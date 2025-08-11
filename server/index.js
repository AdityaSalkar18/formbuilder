
require('dotenv').config();
const express = require('express');
const cors = require("cors");
const ConnectBD = require('./db');
const app = express();
const port = process.env.PORT || 8080
const formRoutes = require("./routes/formRoutes");
const responseRoutes = require("./routes/responseRoutes");

ConnectBD();
// app.get('/', (req,res) =>{
//     res.send('Hello World!')    
// })
app.use(cors());
app.use(express.json());


app.use("/api/forms", formRoutes);
app.use("/api/responses", responseRoutes);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});