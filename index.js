const express = require('express');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = require('./util/database');
const model = require('./model/dataset');

const userRouter = require('./route/userRouter');
const busRouter = require('./route/busRouter');

app.use('/users',userRouter);
app.use('/buses',busRouter);

app.get('/',(req,res)=>{
    res.send('BusBooking');
})

db.sync({force:false}).then(()=>{
    app.listen(3000,(err)=>{
        console.log('Server Started.');
    })
})
.catch((err)=>{
    console.log(err);
})

/*(async () => {
  try {
    await db.authenticate();
    console.log('Connection to database formed.');

    await db.sync({ force: false });
    console.log('Database synced.');

    app.listen(3000, () => {
      console.log('Server Started.');
    });
  }
  catch(err) {
    console.error(err);
  }
})();
*/

