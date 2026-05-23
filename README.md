
npm install
npm run dev

Supabase SQL:

create extension if not exists "uuid-ossp";

create table groups (
 id uuid primary key default uuid_generate_v4(),
 name text
);

create table students (
 id uuid primary key default uuid_generate_v4(),
 group_id uuid references groups(id),
 name text,
 specialization text
);

create table examiners (
 id uuid primary key default uuid_generate_v4(),
 name text
);

create table criteria (
 id uuid primary key default uuid_generate_v4(),
 phase text,
 name text,
 weight numeric
);

create table scores (
 id uuid primary key default uuid_generate_v4(),
 student_id uuid,
 examiner_id uuid,
 criterion_id uuid,
 value numeric
);
