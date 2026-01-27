 const {Sequelize} = require('sequelize');
const sequelize = new Sequelize('busbooking','root','@dbquery123',{
    host:'localhost',
    dialect:'mysql'
});

(async()=>{
    try{
        await sequelize.authenticate();
        console.log('Connection to database formed.');
    }
    catch(err){
        console.log(err);
    }
})();


 module.exports = sequelize;