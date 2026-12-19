const app = require('./src/app');
const connectDB = require('./src/db/db');

// establishing the connection of database
connectDB();

// server is started by listening on port 3000
app.listen(3000, () => {
    console.log("Server is running on port 3000");
})