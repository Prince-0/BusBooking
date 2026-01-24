const db = require('../util/database');

const getBusAvailSeats = (req,res)=>{
    const {seats} = req.params;
    const getUserQuery = `select * from buses where availableSeats > ?`;
        db.execute(getUserQuery, [seats] , (err,result)=>{
            if(err){
                console.log(err.message);
                res.status(500).send(err.message);
                return;
            }
    
            console.log('available seats in buses');
            res.status(200).send(result);
        })
}

const postBuses = (req,res)=>{
    const {busNumber , totalSeats , availableSeats} = req.body;
    const insertUserQuery = `insert into buses(busNumber, totalSeats, availableSeats) values(?,?,?)`;
     db.execute(insertUserQuery , [busNumber , totalSeats , availableSeats], (err)=>{
        if(err){
            console.log(err.message);
            res.status(500).send(err.message);
            return;
        }

        console.log('Bus data added.');
        res.status(200).send(`Bus with bus number ${busNumber} added.`);
     })
}

module.exports = { getBusAvailSeats , postBuses };