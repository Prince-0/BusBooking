const {Sequelize} = require('sequelize');
const sequelize = new Sequelize('busbooking','root','@dbquery123',{
    host:'localhost',
    dialect:'mysql'
});

 module.exports = sequelize;