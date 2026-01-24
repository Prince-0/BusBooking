 const mysql = require('mysql2');
 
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
 
 })

 module.exports = connection;