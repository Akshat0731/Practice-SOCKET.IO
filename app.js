const express = require("express");
const {createServer} = require("node:http");

const app = express();
const server = createServer(app);

server.listen(3000,()=>{
    console.log(`app is listening at port: ${3000}`);
});

app.get("/",(req,res)=>{
    res.send('<h1>Hello World</h1>');
});
