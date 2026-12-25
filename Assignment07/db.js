const mysql = require("mysql2/promise");
const dotenv = require("dotenv");
dotenv.config();


const db =  mysql.createPool({
       host: process.env.host,
       port: process.env.port,
       user: process.env.user,
       password: process.env.password,
       database: process.env.database,
       allowPublicKeyRetrieval : true 


});


module.exports = db 




