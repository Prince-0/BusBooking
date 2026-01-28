const {Buses} = require('../model/dataset');
const {Op} = require('sequelize');

const getBusAvailSeats = async(req,res)=>{
    try{
        const minSeats = Number(req.params.seats);
        const {id} = req.params;
        const bus = await Buses.findAll({
            where: {
                availableSeats: {
                [Op.gt]: minSeats
                }
            }
        });
        return res.status(200).send(bus);
    }
    catch(err){
        console.log(err.message);
        res.status(500).send(err.message);
    }
}

const postBuses = async(req,res)=>{
    try{
        const {busNumber,totalSeats,availableSeats} = req.body;
        await Buses.create({busNumber,totalSeats,availableSeats});
        return res.status(200).send(`Bus with busNo.:${busNumber} is added.`);
    }
    catch(err){
        console.log(err.message);
        res.status(500).send(err.message);
    }
}

module.exports = {getBusAvailSeats , postBuses};