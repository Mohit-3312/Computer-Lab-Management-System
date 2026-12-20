import app from "./app.js";
import connectDB from "./config/dbConnect.js";

connectDB().then(() => {
  app.listen(process.env.PORT, () => {
    console.log("server is running on http://localhost:3000/api");
  });
});
