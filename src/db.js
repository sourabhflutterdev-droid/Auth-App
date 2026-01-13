const mongoose = require("mongoose");

const connection = mongoose
  .connect(
    "mongodb+srv://sourabhflutterdev_db_user:v4Dcg3U1x9rxEMl5@cluster0.hsjybcz.mongodb.net/firstclass?appName=Cluster0"
  )
  .then((value) => {
    console.log("Db is Connected!!");
  });

module.exports=connection;