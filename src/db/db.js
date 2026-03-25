const mongoose = require("mongoose");
const mongoUrl = process.env.MONGO_URI;
async function connectToMongo() {
  try {
    await mongoose.connect(mongoUrl);
    console.log("connected to mongoDB");
  } catch (err) {
    console.log(err);
  }
}
module.exports = connectToMongo;
