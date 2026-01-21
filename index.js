const express = require('express');
const mysql = require('mysql2');
const app = express();

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '@dbquery123',
    database: 'busbooking'
    })

connection.connect((err)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log('Connection created');

    const userTable = `create table users(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(20),
    email VARCHAR(20)
    )`
     
    const busTable = `create table buses(
    id INT AUTO_INCREMENT PRIMARY KEY,
    busNumber VARCHAR(10),
    totalSeats INT,
    availableSeats INT
    )`
    
    const bookingTable = `create table bookings(
    id INT AUTO_INCREMENT PRIMARY KEY,
    seatNumber INT
    )`
     
    const paymentTable = `create table payments(
    id INT AUTO_INCREMENT PRIMARY KEY,
    amountPaid INT,
    paymentStatus VARCHAR(10)
    )`

    connection.execute(userTable,()=>{
        console.log('User Table created!');
    })

    connection.execute(busTable,()=>{
        console.log('Bus Table created!');
    })
    
    connection.execute(bookingTable,()=>{
        console.log('Booking Table created!');
    })
    
    connection.execute(paymentTable,()=>{
        console.log('Payment Table created!');
    })
    
})

app.get('/',(req,res)=>{
    res.send('BusBooking');
})

app.listen(3000,(err)=>{
    console.log('Server started');
})