const express = require("express");
const app = express();
require("dotenv").config();
require("./conn/connection");
const user = require("./routes/user");

app.use(express.json());
app.use("/api/v1", user);

app.listen(process.env.PORT, () => {
    console.log(`Server started successfully at ${process.env.PORT}`);
});
