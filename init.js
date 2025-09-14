const mongoose = require("mongoose");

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

// require the chat module
const Chat = require("./models/chat.js");

// // Insert one sample data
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

// Insert many sample data
// Chat.insertMany([
//     {from: "", to: "", msg: "", date: new Date()},
//     {from: "", to: "", msg: "", date: new Date()},
//     {from: "", to: "", msg: "", date: new Date()},
//     {from: "", to: "", msg: "", date: new Date()},
//     {from: "", to: "", msg: "", date: new Date()},
// ]);
//OR
// Chat.insertMany([
//   { from: "Alice", to: "Bob", msg: "Hey Bob, how's it going?", created_at: new Date() },
//   { from: "Bob", to: "Alice", msg: "All good! Just working on the new project.", created_at: new Date() },
//   { from: "Charlie", to: "Dave", msg: "Did you check out the new API docs?", created_at: new Date() },
//   { from: "Dave", to: "Charlie", msg: "Yes! Super helpful. We should refactor our routes.", created_at: new Date() },
//   { from: "Eve", to: "Frank", msg: "Lunch today?", created_at: new Date() },
//   { from: "Frank", to: "Eve", msg: "Sure, let's go around 1?", created_at: new Date() },
//   { from: "Grace", to: "Heidi", msg: "Can you send me the report?", created_at: new Date() },
//   { from: "Heidi", to: "Grace", msg: "Just emailed it to you.", created_at: new Date() },
//   { from: "Ivan", to: "Judy", msg: "Happy birthday!", created_at: new Date() },
//   { from: "Judy", to: "Ivan", msg: "Thanks a lot!", created_at: new Date() }
// ]);

let allChats = [
    {
        from: "Alice", 
        to: "Bob", 
        msg: "Hey Bob, how's it going?", 
        created_at: new Date() 
    },
    { 
        from: "Bob", 
        to: "Alice", 
        msg: "All good! Just working on the new project.", 
        created_at: new Date() 
    },
    { 
        from: "Charlie", 
        to: "Dave", 
        msg: "Did you check out the new API docs?", 
        created_at: new Date() 

    },
    { 
        from: "Dave", 
        to: "Charlie", 
        msg: "Yes! Super helpful. We should refactor our routes.", 
        created_at: new Date() 

    },
    { 
        from: "Eve", 
        to: "Frank", 
        msg: "Lunch today?", 
        created_at: new Date() 

    },
    { from: "Frank", 
        to: "Eve", 
        msg: "Sure, let's go around 1?", 
        created_at: new Date() 

    },
    { 
        from: "Grace", 
        to: "Heidi", 
        msg: "Can you send me the report?", 
        created_at: new Date() 

    },
    { 
        from: "Heidi", 
        to: "Grace", 
        msg: "Just emailed it to you.", 
        created_at: new Date() 

    },
    { 
        from: "Ivan", 
        to: "Judy", 
        msg: "Happy birthday!", 
        created_at: new Date() 

    },
    { 
        from: "Judy", 
        to: "Ivan", 
        msg: "Thanks a lot!", 
        created_at: new Date() 

    }
];

Chat.insertMany(allChats)
.then((res)=> {
    console.log(res);
})
.catch((err) => {
    console.log(err);
});