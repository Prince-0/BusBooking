const db = require('../util/database');

const getUsers = (req,res)=>{
    const getUserQuery = `select * from users`;
    db.execute(getUserQuery, (err,result)=>{
        if(err){
            console.log(err.message);
            res.status(500).send(err.message);
            return;
        }

        console.log('Users fetched');
        res.status(200).send(result);
    })
}

const postUsers = (req,res)=>{
    console.log(req.body);
    const {name,email} = req.body;
    const insertUserQuery = `insert into users(name,email) values(?,?)`;
     db.execute(insertUserQuery , [name,email], (err)=>{
        if(err){
            console.log(err.message);
            res.status(500).send(err.message);
            return;
        }

        console.log('User added');
        res.status(200).send(`User with name ${name} added.`);
     })
}

module.exports = { getUsers , postUsers };