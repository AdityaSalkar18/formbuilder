
require('dotenv').config();
const express = require('express');
const ConnectBD = require('./db');
const app = express();
const port = process.env.PORT || 8080


ConnectBD();
// app.get('/', (req,res) =>{
//     res.send('Hello World!')    
// })




app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});