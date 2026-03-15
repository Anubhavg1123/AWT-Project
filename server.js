const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(bodyParser.json());

/* DATABASE */

const db = new sqlite3.Database("./business.db", (err) => {
  if (err) {
    console.log("Database connection failed");
  } else {
    console.log("Connected to SQLite Database");
  }
});

/* REGISTER */

app.post("/register", (req, res) => {

const {name,email,password,role} = req.body;

const sql = "INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)";

db.run(sql,[name,email,password,role],function(err){

if(err){
res.json({message:"Registration Failed"});
}

else{
res.json({message:"Registration Successful"});
}

});

});

/* LOGIN */

app.post("/login", (req, res) => {

const {email,password} = req.body;

const sql = "SELECT * FROM users WHERE email=? AND password=?";

db.get(sql,[email,password],(err,row)=>{

if(row){
res.json({
message:"Login Successful",
user:row
});
}

else{
res.json({
message:"Invalid Login"
});
}

});

});

/* SERVER */

app.listen(3000, () => {
console.log("Server running on http://localhost:3000");
});