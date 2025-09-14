// Basic Setup
const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const mongoose = require("mongoose");
// const Chat = require("./models/chat");

main()
.then(()=>{
    console.log("Connection Successful");
})
.catch((err)=>{
    console.log(err);
});

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
};

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.listen(port, ()=>{
    console.log("app is listening on port: " + port);
});

app.get("/", (req, res)=>{
    res.send("app is working");
});


// // require the chat module
// const Chat = require("./models/chat.js");
// let chat1 = new Chat({
//     from: "neha",
//     to: "priya",
//     msg: "send me your exam sheet",
//     created_at: new Date(),         // new Date() creates a random date
// });

// chat1.save()
// .then((res) => {
//     console.log(res);
// })
// .catch((err) => {
//     console.log(err);
// });

// to attach style.css
app.use(express.static(path.join(__dirname, "public")));

// Index Route
const Chat = require("./models/chat");
app.get("/chats", async (req, res)=>{
    let chats = await Chat.find(); 
    console.log(chats);
    // res.send("all chats are showing");
    res.render("index.ejs", {chats});
});

// Get request for /chat/new
app.get("/chats/new", (req, res) => {
    res.render("new.ejs");
});

// To parse the req.body data
app.use(express.urlencoded({encoded: true}));

// handle post request for /chats
app.post("/chats", (req, res) => {
    let { from, to, msg } = req.body;
    let newChat = new Chat({
        from: from,
        to: to,
        msg: msg,
        created_at: new Date(),
    });
    //save in database
    newChat.save()
    .then((res) => {
        console.log("Chat was saved \n" + res);
    })
    .catch((err) => {
        console.log(err);        
    });
    // note: .save() is an asynchronous function but we dont use await and async in this beacuse there is .then() in this which tells js that it is an asynchronous function

    res.redirect("/chats");
});


//edit route
app.get("/chats/:id/edit", async (req, res) => {
    let { id } = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs", { chat });
});

// require the override 
const methodOverride = require("method-override");
app.use(methodOverride("_method"));

// update route
app.put("/chats/:id", async (req, res) => {
    let { id } = req.params;
    let { msg: newMsg } = req.body;
    let updatedChat = await Chat.findByIdAndUpdate(id, {msg: newMsg}, {runValidators: true, new: true}); 
    console.log(updatedChat);
    res.redirect("/chats");
});

// destroy route
app.delete("/chats/:id", async (req, res) => {
    let { id } = req.params;
    let deletedChat = await Chat.findByIdAndDelete(id);
    // .then((res) => {
    //     console.log(res);
    // })
    // .catch((err) => {
    //     console.log(err);
    // })
    console.log(deletedChat);
    res.redirect("/chats");
});
