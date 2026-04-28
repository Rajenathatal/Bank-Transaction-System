CREATE DATABASE bank_system;
USE bank_system;

CREATE TABLE transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_name VARCHAR(100),
    account_number VARCHAR(20),
    card_number VARCHAR(20),
    cvv VARCHAR(5),
    address VARCHAR(255),
    amount INT,
    type VARCHAR(50),
    date DATE
);
