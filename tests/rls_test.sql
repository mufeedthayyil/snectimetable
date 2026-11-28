\set ON_ERROR_STOP on
create schema t;
grant usage on schema t to anon, authenticated;
create function t.check(label text, ok boolean) returns void language plpgsql as $$ begin if not coalesce(ok,false) then raise exception 'FAILED: %', label; end if; raise notice 'ok   %', label; end $$;
create function t.fails(label text, stmt text) returns void language plpgsql as $$
declare n int;
begin
  begin execute stmt; get diagnostics n = row_count;
    if n > 0 then raise exception 'FAILED (statement succeeded, % rows): %', n, label; end if;
    raise notice 'ok   % (0 rows)', label; return;
  exception when insufficient_privilege or check_violation or others then
    if sqlerrm like 'FAILED%' then raise; end if;
    raise notice 'ok   % (%)', label, sqlerrm;
  end;
end $$;
create function t.me(u uuid) returns void language sql as $$ select set_config('request.jwt.claim.sub', u::text, true) $$;
grant execute on all functions in schema t to anon, authenticated;

insert into auth.users (id, email, raw_user_meta_data) values
 ('00000000-0000-0000-0000-00000000000a', 'super@snec.test', '{"full_name":"Sue Admin"}'),
 ('00000000-0000-0000-0000-0000000000a1', 'a@snec.test',     '{"full_name":"Ann"}'),
 ('00000000-0000-0000-0000-0000000000b2', 'b@snec.test',     '{"full_name":"Bob"}'),
 ('00000000-0000-0000-0000-0000000000c3', 'c@snec.test',     '{}');
select t.check('profile row made for each signup', (select count(*) from public.profiles) = 4);
select t.check('everyone starts as plain user', (select count(*) from public.profiles where role = 'user') = 4);
select t.check('full name copied from sign-up data', (select full_name from public.profiles where email = 'super@snec.test') = 'Sue Admin');
update public.profiles set role = 'super' where email = 'super@snec.test';

-- SNEC admin creates colleges and hands them out
begin; set local role authenticated; select t.me('00000000-0000-0000-0000-00000000000a');
insert into public.colleges (id, name, data) values
 ('c0000000-0000-0000-0000-000000000001', 'College One', '{"x":1}'),
 ('c0000000-0000-0000-0000-000000000002', 'College Two', '{"x":2}');
insert into public.college_members values
 ('c0000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000a1'),
 ('c0000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-0000000000b2');
select t.check('super sees both colleges', (select count(*) from public.colleges) = 2);
select t.check('super sees all profiles', (select count(*) from public.profiles) = 4);
select t.check('super sees all memberships', (select count(*) from public.college_members) = 2);
commit;

-- Ann: member of College One
begin; set local role authenticated; select t.me('00000000-0000-0000-0000-0000000000a1');
select t.check('Ann sees only her college', (select count(*) from public.colleges) = 1 and (select name from public.colleges) = 'College One');
select t.check('Ann sees only herself in profiles', (select count(*) from public.profiles) = 1);
select t.check('Ann sees only her own membership', (select count(*) from public.college_members) = 1);
select t.check('Ann can read the data of her college', (select data->>'x' from public.colleges) = '1');
update public.colleges set name = 'College One (edited)' where id = 'c0000000-0000-0000-0000-000000000001';
select t.check('Ann can edit her college', (select name from public.colleges) = 'College One (edited)');
select t.fails('Ann cannot edit College Two', $q$update public.colleges set name = 'hacked' where id = 'c0000000-0000-0000-0000-000000000002'$q$);
select t.fails('Ann cannot create a college', $q$insert into public.colleges (name) values ('Mine')$q$);
select t.fails('Ann cannot delete her college', $q$delete from public.colleges where id = 'c0000000-0000-0000-0000-000000000001'$q$);
select t.fails('Ann cannot make herself super', $q$update public.profiles set role = 'super' where email = 'a@snec.test'$q$);
select t.fails('Ann cannot change her email', $q$update public.profiles set email = 'x@x.test' where email = 'a@snec.test'$q$);
select t.fails('Ann cannot join College Two', $q$insert into public.college_members values ('c0000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-0000000000a1')$q$);
select t.fails('Ann cannot remove her own membership', $q$delete from public.college_members where user_id = '00000000-0000-0000-0000-0000000000a1'$q$);
commit;
select t.check('Ann edit was kept', (select name from public.colleges where id = 'c0000000-0000-0000-0000-000000000001') = 'College One (edited)');
select t.check('College Two untouched', (select name from public.colleges where id = 'c0000000-0000-0000-0000-000000000002') = 'College Two');

-- Bob: member of College Two. Cat: member of nothing.
begin; set local role authenticated; select t.me('00000000-0000-0000-0000-0000000000b2');
select t.check('Bob sees only College Two', (select count(*) from public.colleges) = 1 and (select name from public.colleges) = 'College Two');
commit;
begin; set local role authenticated; select t.me('00000000-0000-0000-0000-0000000000c3');
select t.check('person with no college sees nothing', (select count(*) from public.colleges) = 0);
select t.fails('person with no college cannot create one', $q$insert into public.colleges (name) values ('Sneaky')$q$);
commit;

-- Signed-out visitor
begin; set local role anon;
select t.fails('anon cannot read colleges', $q$select 1 from public.colleges$q$);
select t.fails('anon cannot read profiles', $q$select 1 from public.profiles$q$);
select t.fails('anon cannot insert colleges', $q$insert into public.colleges (name) values ('x')$q$);
select t.fails('anon cannot call is_super', $q$select public.is_super()$q$);
commit;

-- Save stamp and the lock the app relies on
begin; set local role authenticated; select t.me('00000000-0000-0000-0000-0000000000a1');
create temp table stamp as select updated_at from public.colleges;
grant all on stamp to authenticated;
select pg_sleep(0.01);
update public.colleges set data = '{"x":9}' where id = 'c0000000-0000-0000-0000-000000000001';
select t.check('save stamp moves forward', (select updated_at from public.colleges) > (select updated_at from stamp));
select t.fails('save with an old stamp is refused (0 rows)', $q$update public.colleges set data = '{"x":10}' where id = 'c0000000-0000-0000-0000-000000000001' and updated_at = (select updated_at from stamp)$q$);
commit;

-- SNEC admin manages people
begin; set local role authenticated; select t.me('00000000-0000-0000-0000-00000000000a');
update public.profiles set role = 'super' where email = 'b@snec.test';
select t.check('super can promote someone', (select role from public.profiles where email = 'b@snec.test') = 'super');
update public.profiles set role = 'user' where email = 'b@snec.test';
insert into public.college_members values ('c0000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000b2');
select t.check('super can add a person to a college', (select count(*) from public.college_members) = 3);
delete from public.college_members where user_id = '00000000-0000-0000-0000-0000000000b2' and college_id = 'c0000000-0000-0000-0000-000000000001';
select t.check('super can remove a person from a college', (select count(*) from public.college_members) = 2);
delete from public.colleges where id = 'c0000000-0000-0000-0000-000000000002';
select t.check('super can delete a college', (select count(*) from public.colleges) = 1);
select t.check('deleting a college removes its memberships', (select count(*) from public.college_members) = 1);
commit;
delete from auth.users where email = 'a@snec.test';
select t.check('deleting an account removes its profile', (select count(*) from public.profiles where email = 'a@snec.test') = 0);
select t.check('deleting an account removes its memberships', (select count(*) from public.college_members where user_id = '00000000-0000-0000-0000-0000000000a1') = 0);
