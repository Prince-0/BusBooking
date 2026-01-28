const {Sequelize , DataTypes} = require('sequelize');
const sequelize = require('../util/database');

const Users = sequelize.define('users',{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        allowNull:false,
        autoIncrement:true
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    email:{
        type:DataTypes.STRING,
        allowNull:false
    }   
},
    {
        timestamps:false
    }
)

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

module.exports = {Users, Buses};