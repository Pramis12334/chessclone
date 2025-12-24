
const express=require('express');
const app = express();
const path =require('path');
const http=require('http');
const socket =require('socket.io');

const server=http.createServer(app);
const { Chess } = require('chess.js');
const io = socket(server);

const chess= new Chess();
let player = {};
let currentPlayer= "W";




app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname,'public')));

app.get('/',function(req, res) {
    res.render("index",{ title: "Chess game"});
})

server.listen(3000, function() {
    console.log("server is working on port 3000");
});
