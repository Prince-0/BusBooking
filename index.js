const express = require('express');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
    console.log('Incoming request:', req.method, req.url, req.body);
    next();
});

const userRouter = require('./route/userRouter');
const busRouter = require('./route/busRouter');

app.use('/users',userRouter);
app.use('/buses',busRouter);

app.get('/',(req,res)=>{
    res.send('BusBooking');
})

const initialDB = require('./util/initialDB');
(async()=>{
    await initialDB();

    app.listen(3000,(err)=>{
    console.log('Server started');
    })
})();

