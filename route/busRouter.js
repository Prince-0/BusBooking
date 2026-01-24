const express = require('express');
const route = express.Router();
const busController = require('../controller/busController');

route.get('/available/:seats', busController.getBusAvailSeats);
route.post('/',busController.postBuses);


module.exports = route;