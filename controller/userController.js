const {Users} = require('../model/dataset');

const getUsers = async(req,res)=>{
    try{
        const user = await Users.findAll();
        return res.status(200).send(user);
    }
    catch(err){
        console.log(err);
        res.status(500).send(err.message);
    }
}

const postUsers = async(req,res)=>{
    try{
        const {name,email} = req.body;
        await Users.create({name,email});
        return res.status(200).send(`User with name:${name} added.`);
    }
    catch(err){
        console.log(err.message);
        res.status(500).send(err.message);
    }
}

module.exports = {getUsers,postUsers};