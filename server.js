// what is the diff between a caught and uncaught exception
// why should we exist the process after an uncaught exception
// can u use try...catch to handel errors inside setTimeout? why or why not?
// what tools can u use in production to restart the apps taht crashes due to uncaught-exceptions?
// process.on('uncaughtException',(err)=>
// {
//   console.error("caught globally:",err.message)
//   process.exit(1)
// })

// setTimeout(()=>{
//   throw new Error("this is an uncaught exception")
// },2000)

//file system-> read,write,update,delete,rename  (binaryfiles(visual data->jpg,png) and textfiles)
//import fs from "fs";
// fs.writeFile('hello.txt', 'hello from fs module', ()=>
// {
//   console.log('file created');
// })
//utf-8 speficy character feeds
// fs.readFile("hello.txt", "utf-8", (err, data) => {
//   if (err) console.error("error", err);
//   else console.log("file content", data);
// });
//
// fs.appendFile("hello.txt", "\n this is a new file", () => {
//   console.log("line added");
// });
// fs.rename("hello.txt", 'newfile.txt',()=>
// {
//   console.log('File renamed')
// })
// fs.unlink("newfile.txt", ()=>
// {
//   console.log('file deleted')
// })
//using readfile read .jpg file

// import fs from 'fs'
// fs.readFile('chitkara.jpg', (err,data)=>
// {
//   fs.writeFile('output.jpg', data,()=>
//   {
//     console.log('image copied using buffer')
//   })
// })
// import fs from 'fs'
// fs.readFile('l.PNG', (err,data)=>
// {
//   fs.writeFile('output2.PNG', data,()=>
//   {
//     console.log('image copied using buffer')
//   })
// })

// import fs from 'fs'
// fs.writeFile('first.txt','hi i am sneha i am in 3rd year', ()=>
// {
//   console.log('file created')
// }
// )
// fs.readFile('first.txt','utf-8', (err,data)=>
// {
//  console.log(data.slice(0,5))
// })
// import fs from "fs";
// import chalk from "chalk";
// console.log(chalk.green("sucess"));
// console.log(chalk.red("sucess"));
// console.log(chalk.yellow("sucess"));
// console.log(chalk.blue.bgWhite.bold("INFO"));

// import fs, { writeFile } from "fs";
// import chalk from "chalk";
// fs.writeFile("sec.txt", "hi i am sneha sharma", () => {
//   console.log(chalk.yellow("file is created"));
//   console.log(chalk.green("yes created"));
// });
// fs.readFile("sec.txt", "utf-8", (error, data) => {
//   console.log(chalk.red(data.slice(0, 4)));
//   console.log(chalk.blue(data.slice(4, 6)));
//   console.log(chalk.green(data.slice(5, 7)));
// });

// import http from "http";
// const server =http.createServer((req, res)=>
// {
//   res.writeHead(200,{'content-Type':'text/plan'})
//   res.end('hello world')
// })
// server.listen(3000,()=>
// {
//   console.log("http://localhost:3000")
// })

// import http from "http";
// const server = http.createServer((req, res) => {
//   if (req.method == "GET") {
//     if (req.url == "/") {
//       res.writeHead(200, { "Content-Type": "text/plain" });
//       res.end("welcome to the Home Page");
//     } else if (req.url == "/about") {
//       res.writeHead(200, { "Content-Type": "text/plain" });
//       res.end("this is about page");
//     } else {
//       res.writeHead(404, { "Content-Type": "text/plain" });
//       res.end("page not found");
//     }
//   } else {
//     res.writeHead(405, { "Content-Type": "text/plain" });
//     res.end("method not allowed");
//   }
// });
// server.listen(3003, () => {
//   console.log("server is running");
// });
// url
// import http from 'http';
// import url from 'url';

// const data = [
//     { id: 1, name: "Sneha", role: "Student" },
//     { id: 2, name: "Kashvi", role: "Trainer" },
//     { id: 3, name: "shreya", role: "Developer" },
// ];

// const server = http.createServer((req, res) => {
//     const { pathname, query } = url.parse(req.url, true);

//     if (req.method === "GET") {
//         if (pathname === "/users") {
//             if (query.id) {
//                 const user = data.find(u => u.id === parseInt(query.id));
//                 if (user) {
//                     res.writeHead(200, { "Content-Type": "application/json" });
//                     res.end(JSON.stringify(user));
//                 } else {
//                     res.writeHead(404, { "Content-Type": "application/json" });
//                     res.end(JSON.stringify({ message: "User Not Found" }));
//                 }
//             } else {
//                 res.writeHead(200, { "Content-Type": "application/json" });
//                 res.end(JSON.stringify(data));
//             }
//             return;
//         }

//         if (pathname === "/user" && query.id) {
//             const user = data.find(u => u.id === parseInt(query.id));
//             if (user) {
//                 res.writeHead(200, { "Content-Type": "application/json" });
//                 res.end(JSON.stringify(user));
//             } else {
//                 res.writeHead(404, { "Content-Type": "application/json" });
//                 res.end(JSON.stringify({ message: "User Not Found" }));
//             }
//             return;
//         }
//     }

//     res.writeHead(404, { "Content-Type": "text/plain" });
//     res.end("Route not Found");
// });

// server.listen(3000, () => {
//     console.log("Server running at http://localhost:3000");
// });

// import http from "http";
// import { URL } from "url";

// let people = [
//   { id: 1, name: "sneha", age: 45 },
//   { id: 2, name: "shrea", age: 35 },
//   { id: 3, name: "anuj", age: 25 },
//   { id: 4, name: "sahil", age: 15 },
//   { id: 5, name: "kartik", age: 65 },
// ];

// const server = http.createServer((req, res) => {
//   const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
//   const id = parseInt(parsedUrl.searchParams.get("id"));

//   if (req.method === "POST" && parsedUrl.pathname === "/add") {
//     let body = "";

//     req.on("data", (chunk) => {
//       body += chunk;
//     });

//     req.on("end", () => {
//       const newPerson = JSON.parse(body);
//       newPerson.id = people.length + 1;
//       people.push(newPerson);

//       res.writeHead(201, { "Content-Type": "application/json" });
//       res.end(
//         JSON.stringify({
//           message: "Person added successfully",
//           person: newPerson,
//         })
//       );
//     });

//   } else if (req.method === "PUT" && parsedUrl.pathname === "/update") {
//     let body = "";

//     req.on("data", (chunk) => {
//       body += chunk;
//     });

//     req.on("end", () => {
//       const updatedData = JSON.parse(body);
//       const index = people.findIndex((p) => p.id === id);

//       if (index !== -1) {
//        people[index] = { id: people[index].id, ...updatedData };

//         res.writeHead(200, { "Content-Type": "application/json" });
//         res.end(
//           JSON.stringify({
//             message: "Person updated successfully",
//             updated: people[index],
//           })
//         );
//       } else {
//         res.writeHead(404, { "Content-Type": "application/json" });
//         res.end(JSON.stringify({ error: "Person not found" }));
//       }
//     });

//   } else if (req.method === "PATCH" && parsedUrl.pathname === "/patch") {
//     let body = "";

//     req.on("data", (chunk) => {
//       body += chunk;
//     });

//     req.on("end", () => {
//       const patchData = JSON.parse(body);
//       const index = people.findIndex((p) => p.id === id);

//       if (index !== -1) {
//         people[index] = { ...people[index], ...patchData };

//         res.writeHead(200, { "Content-Type": "application/json" });
//         res.end(
//           JSON.stringify({
//             message: "Person updated (PATCH)",
//             person: people[index],
//           })
//         );
//       } else {
//         res.writeHead(404, { "Content-Type": "application/json" });
//         res.end(JSON.stringify({ message: "Person not found" }));
//       }
//     });
//   }
//     else if (req.method === "DELETE" && parsedUrl.pathname === "/delete") {
//   const index = people.findIndex(p => p.id === id);

//   if (index !== -1) {
//     const deleted = people.splice(index, 1); // remove 1 item at index

//     res.writeHead(200, { "Content-Type": "application/json" });
//     res.end(JSON.stringify({
//       message: "Person deleted successfully",
//       deleted: deleted[0]
//     }));
//   } else {
//     res.writeHead(404, { "Content-Type": "application/json" });
//     res.end(JSON.stringify({ error: "Person not found" }));
//   }
// }

// else if (req.method === "GET" && parsedUrl.pathname === "/people") {
//     res.writeHead(200, { "Content-Type": "application/json" });
//     res.end(JSON.stringify(people));

//   } else {
//     res.writeHead(404, { "Content-Type": "application/json" });
//     res.end(JSON.stringify({ error: "Route not found or Method not allowed" }));
//   }
// });

// server.listen(3002, () => {
//   console.log("Server is running on port 3001");
// });

// import express from "express";
// const app = express(); //middleware

// app.use(express.json());
// let users = [
//   { id: 1, name: "sneha", age: 23 },
//   { id: 2, name: "shreya", age: 29 },
//   { id: 3, name: "jasmine", age: 21 },
// ];
// app.get("/users", (req, res) => {
//   res.json(users);
// });
// app.get("/users/:id", (req, res) => {
//   const id = parseInt(req.params.id);
//   const user = users.find((u) => u.id === id);
//   user ? res.json(user) : res.status(404).send("user not found");
// });
// app.post("/users", (req, res) => {
//   const newUser = {
//     id: users.length + 1,
//     name: req.body.name,
//     age: req.body.age,
//   };
//   users.push(newUser);
//   res.status(201).json(newUser);
// });
// app.put("/users/:id", (req, res) => {
//   const id = parseInt(req.params.id);
//   const userIndex = users.find((u) => u.id === id);
//   if (userIndex === -1) return res.status(404).send("user not found");
//   users[userIndex] = {
//     id: id,
//     name: req.body.name,
//     age: req.body.age,
//   };
//   res.json(users[userIndex]);
// });
// app.patch("/users/:id", (req, res) => {
//   const id = parseInt(req.params.id);
//   const user = users.find((u) => u.id === id);

//   if (!user) {
//     return res.status(404).send("User not found");
//   }
//   if (req.body.name !== undefined) user.name = req.body.name;
//   if (req.body.age !== undefined) user.age = req.body.age;

//   res.json(user);
// });
// app.delete("/users/:id", (req, res) => {
//   const id = parseInt(req.params.id);

//   const userIndex = users.findIndex((u) => u.id === id);

//   if (userIndex === -1) {
//     return res.status(404).send("User not found");
//   }

//   const deletedUser = users.splice(userIndex, 1)[0];

//   res.json({ message: "User deleted", user: deletedUser });
// });

// app.listen(3002);

// import express from 'express';
// import mongoose from 'mongoose';
// import { User } from "./mongo.js";
// const app=express();
// const MONGO_URI="mongodb://localhost:27017/mydb"
// app.use(express.json());
// mongoose.connect(MONGO_URI,
// {
//   useNewUrlParser: true,
//   useUnifiedTopology: true
// })
// //mongoose.connect(MONGO_URI);

// .then(()=>
// console.log('connect to Mongodb'))
//  .catch(err=> console.error("mongodb connected error", err))
//  app.post('/users', async(req, res)=>
// {
//   const user=new User(req.body);
//   await user.save();
//   res.send(user);
// })

// app.get("/users", async(req,res)=>
// {
//   const user=await User.find();
//   res.send(user);
// })
// app.get('/users/:id', async (req, res) => {
//   const user = await User.findById(req.params.id);

//   if (!user) {
//     return res.status(404).send({ message: "User not found" });
//   }

//   res.send(user);
// });

// app.put("/users/:id", async (req, res) => {
//   const user = await User.findByIdAndUpdate(
//     req.params.id,
//     req.body,
//     { new: true }
//   );

//   if (!user) {
//     return res.status(404).send({ message: "User not found" });
//   }

//   res.send(user);
// });
// app.delete('/users/:id', async (req, res) => {
//   const user = await User.findByIdAndDelete(req.params.id);

//   if (!user) {
//     return res.status(404).send({ message: "User not found" });
//   }

//   res.send({ message: "User deleted successfully", user });
// });

// app.listen(3000, ()=>
// {
//   console.log('http://localhost:3000');
// })



//authentication
import express from 'express';
import session from 'express-session';
import passport from 'passport';
import dotenv from 'dotenv'
import { Strategy as GoogleStrategy} from 'passport-google-oauth20';

dotenv.config();


const app=express();


app.use(session({
    secret: process.env.SESSION_SECRET,
    resave:false,
    saveUninitialized:false
}));

app.use(passport.initialize());
app.use(passport.session());

passport.use(new GoogleStrategy({
    clientID:process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "/auth/google/callback",
},(accessToken, refreshToken, profile,done)=>{
    return done(null, profile);
}));

passport.serializeUser((user,done)=>done(null, user));
passport.deserializeUser((user,done)=>done(null, user));

app.get('/',(req,res)=>{
    res.send(`<h1>home</h1><a href="/auth/google">Login with Google</a>`);

})

app.get('/auth/google',
    passport.authenticate('google',{
        scope:["profile", "email"]
    })
);

app.get("/auth/google/callback",
    passport.authenticate("google",{
        failureRedirect: '/',
        successRedirect: '/profile'
    })
);

app.get('/profile',(req, res)=>{
    if(!req.user)return res.redirect('/');
    res.send(`<h1>HOME</h1>`)

})
app.get("/logout", (req,res)=>{
    req.logout(
        res.redirect('/')
    )
})

app.listen(3000, ()=>{
    console.log("http://localhost:3000");
})