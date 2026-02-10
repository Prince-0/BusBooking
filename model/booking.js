const {Sequelize , DataTypes} = require('sequelize');
const sequelize = require('../util/database');


const Booking = sequelize.define('booking',{
    userId:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        allowNull:false,
        autoIncrement:true
    },
    busId:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    seatNumber:{
        type:DataTypes.INTEGER,  
        allowNull:false
    }   
},
    {
        timestamps:false
    }
)

module.exports = Booking;