// Configuracion de conexion con MongoDB
import mongoose from "mongoose";
import config from "./config.js";

// Exit from the write callback: stderr is async on pipes (e.g. Render), so a plain
// console.error + process.exit could drop the message.
mongoose.connect(config.MONGO_URL).catch((err) => {
  process.stderr.write(`MongoDB connection failed (check MONGO_URL): ${err.message}\n`, () => process.exit(1));
});

const db = mongoose.connection;

db.on("error", console.error.bind(console, "Connection error:"));
db.once("open", () => {
  console.log("Connected to MongoDB!");
});

export default db;
