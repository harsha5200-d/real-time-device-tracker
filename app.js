// const express = require('express');
// const app = express();
// const path = require('path');
// const http = require('http');

// const socketio = require('socket.io')

// const server = http.createServer(app);

// const io = socketio(server);

// app.set('view engine', 'ejs');
// app.use(express.static(path.join(__dirname, 'public')));


// io.on('connection', function(socket){
//     console.log("New user connected");
//     socket.on('disconnect', function(){
//         console.log("User disconnected");
//     })
//     socket.on('chat message', function(msg){
//         console.log("Message: " + msg);
//         io.emit('chat message', msg);
//     })  
// })

// app.get('/', function(req,res){
//     res.render('index.ejs');
// })

// app.listen(3000, function(){
//     console.log("Server is running on port 3000");
// })

const express = require("express");
const path = require("path");
const http = require("http");
const socketio = require("socket.io");

const app = express();

// Create Server
const server = http.createServer(app);

// Socket.io
const io = socketio(server);

// View Engine
app.set("view engine", "ejs");

// Static Files
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.get("/", (req, res) => {
    res.render("index");
});

// Socket Connection
io.on("connection", (socket) => {

    
    console.log("New user connected:", socket.id);

    // Receive Location
    socket.on("send-location", (data) => {

        io.emit("receive-location", {
            id: socket.id,
            latitude: data.latitude,
            longitude: data.longitude
        });

    });

    // Disconnect
    socket.on("disconnect", () => {

        console.log("User disconnected:", socket.id);

        io.emit("user-disconnected", socket.id);
    });

});

// Start Server
server.listen(3000, () => {
    console.log("Server is running on port 3000");
});