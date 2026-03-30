-- Create ToDoDb database if it doesn't exist
CREATE DATABASE IF NOT EXISTS ToDoDb;
USE ToDoDb;

-- Create todos table
CREATE TABLE IF NOT EXISTS todos (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    Title VARCHAR(255) NOT NULL,
    Description VARCHAR(500),
    IsCompleted TINYINT(1) DEFAULT 0,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);
