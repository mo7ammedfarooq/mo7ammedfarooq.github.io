CREATE TABLE IF NOT EXISTS messages (
 id bigint generated always as identity primary key,
 name varchar(100) not null, email varchar(254) not null,
 message varchar(3000) not null, created_at timestamptz default now()
);
