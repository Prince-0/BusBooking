const {Sequelize , DataTypes} = require('sequelize');
const sequelize = require('../util/database');

const Buses = sequelize.define('buses',{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true,
        allowNull:false
    },

    busNumber:{
        type:DataTypes.STRING,
        allowNull:false
    },

    totalSeats:{
        type:DataTypes.INTEGER,
        allowNull:false
    },

    availableSeats:{
        type:DataTypes.INTEGER,
        allowNull:false
    }
},
    {
        timestamps:false
    }
)

module.exports = Buses;