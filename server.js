require('dotenv').config();

const express = require('express');
const authRoute = require('./router/auth-router');
const contactRoute = require("./router/contact-router");
const app = express();
const connectDb = require('./utils/db');
const errorMiddleware = require("./middlewares/error-middlewares");

//Mount the router: To use the router in your main Express app, you can "mount" it at a specific URL prefix

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/auth", authRoute);
app.use("/api/form", contactRoute);

app.use(errorMiddleware);


const PORT = 5000;

connectDb().then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
    });
});
