const db = require('./database');

const initDB = async () => {
    const userTable = `create table if not exists users(
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(20),
        email VARCHAR(20)
        )`
        
    const busTable = `create table if not exists buses(
        id INT AUTO_INCREMENT PRIMARY KEY,
        busNumber VARCHAR(10),
        totalSeats INT,
        availableSeats INT
        )`
    
    const insertUsers = `
        INSERT INTO users (name, email)
        SELECT * FROM (
            SELECT 'John Doe', 'john@gmail.com'
            UNION ALL
            SELECT 'Mary Jane', 'mary@gmail.com'
            UNION ALL
            SELECT 'Alex Smith', 'alex@gmail.com'
        ) AS temp
        WHERE NOT EXISTS (SELECT 1 FROM users)
    `;

    const insertBuses = `
        INSERT INTO buses (busNumber, totalSeats, availableSeats)
        SELECT * FROM (
            SELECT 'BUS101', 40, 25
            UNION ALL
            SELECT 'BUS102', 30, 10
            UNION ALL
            SELECT 'BUS103', 50, 20
        ) AS temp
        WHERE NOT EXISTS (SELECT 1 FROM buses)
    `;

    try{
        await db.promise().execute(userTable);
            console.log('User Table created!');
    
        await db.promise().execute(busTable);
            console.log('Bus Table created!');
             
            
        await db.promise().execute(insertUsers);
        await db.promise().execute(insertBuses);

        console.log('Sample data inserted');
    }
    catch(err){
        console.log(err.message);
        throw err;
    }
};

module.exports = initDB;