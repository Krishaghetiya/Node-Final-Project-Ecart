const mongoose = require("mongoose");

mongoose.connect(
  "mongodb+srv://KrishaGhetiya:Sangit@myfirstcluster.k2xcexv.mongodb.net/?appName=MyFirstCluster"
).catch(err => console.error("MongoDB Connection Error: " + err.message));

const db = mongoose.connection;
 
db.once("connected", () => {
  console.log("MongoDB Atlas Connected");
});

module.exports = db;




      