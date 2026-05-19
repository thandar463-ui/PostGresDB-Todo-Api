CREATE DATABASE IF NOT EXISTS todo_db;

USE todo_db;

CREATE TABLE todos (
    id VARCHAR(255) PRIMARY KEY,
    title VARCHAR(30) NOT NULL,
    description TEXT,
    created_at DATE NOT NULL DEFAULT NOW(),

    CONSTRAINT unique_title UNIQUE (title)
);

