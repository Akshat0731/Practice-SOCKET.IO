const express = require("express");
const {createServer} = require("node:http");
const {Server} = require("socket.io");
const path = require("path");
const app = express();
const server = createServer(app);
const io = new Server(server,{connectionStateRecovery : {}});
server.listen(3000,()=>{
    console.log(`app is listening at port: ${3000}`);
});

app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"index.html"));
});

io.on("connection",(socket)=>{
    console.log(socket.id);
    socket.on("disconnect",()=>{
        console.log(`${socket.id} is disconnected`)
    });

    socket.on("message",(msg)=>{
        io.emit("message",msg);
    });
});