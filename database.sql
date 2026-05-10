CREATE DATABASE traveloop;
USE traveloop;

CREATE TABLE users(
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(100)
);

CREATE TABLE trips(
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    trip_name VARCHAR(100),
    start_date DATE,
    end_date DATE,
    description TEXT,
    budget DECIMAL(10,2),
    FOREIGN KEY(user_id) REFERENCES users(id)
);

CREATE TABLE itinerary(
    id INT PRIMARY KEY AUTO_INCREMENT,
    trip_id INT,
    city VARCHAR(100),
    activity VARCHAR(200),
    activity_date DATE,
    cost DECIMAL(10,2),
    FOREIGN KEY(trip_id) REFERENCES trips(id)
);

CREATE TABLE notes(
    id INT PRIMARY KEY AUTO_INCREMENT,
    trip_id INT,
    note TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(trip_id) REFERENCES trips(id)
);