import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
  username: String,
  password: String,
});
export default mongoose.model("User4", userSchema);
//mongodb://localhost:27017/mydb
