// var a=1;
// a=100;
// console.log(a);
// const arr=["snhre","dhsrdan","lsol"];
// for(var i=0;i<arr.length;i++)
// {
//   console.log(arr[i]);
// }
// //objects
// const user=
// {
//   firstname: "sneha",
//   age: 78
// }
// console.log(user["firstname"]);
// //array of objects
// const alluser=[{
//  name: "shsh",
//  age: 5},
//  {

//  name: "pit",
//  age: 45

// }]
// for(let i=0;i<alluser.length;i++)
// {
//   if(alluser[i]["age"]<10)
//   {
//     console.log(alluser[i]["age"]);
//   }
// }
// function sum(a, b)
// {
//   return a+b*100;
// }
// console.log(sum(1,2));
// //callback function
// function sum(num1, num2, fntocall)
// {
//   let result=num1+num2;
//   fntocall(result);
// }
// function displayresult(data)
// {
//   console.log("result of sum is:" + data);
// }
// function dpr(data)
// {
//   console.log("result"+ data);
// }
// const ans=sum(1, 2, displayresult);
// function calculatearithmetic(a, b, airthmeticfun)
// {
// const ans=airthmeticfun(a,b)
// return ans;

// }
// function sum(a,b)
// {
//   return a+b;
// }
// const val=calculatearithmetic(1, 2,  sum);
// console.log(val);

// function getlength(str)
// {
//   console.log(str.length)
//   //console.log(str.indexOf("shara"))
//   console.log(str.lastIndexOf("a"))
//   console.log(str.slice(2,5))
//   console.log(str.substr(2,5))
//   console.log(str.replace("sneha", "surynsh"))
//   console.log(str.split(" "));
//   console.log(str.trim())
//   console.log(parseInt("54"))
//   const arr=[1,2,3]
//   const arr2=[90,89,67]
//   arr.push(45)
//   console.log(arr)
//   arr.pop()
//   console.log(arr)
//    arr.shift() //pop from front of the array
//    console.log(arr)
//   arr.unshift(451)//put something in front of array
//   console.log(arr)
// console.log(arr.concat(arr2))

// }
// getlength(" neha, sharama")

//for each
// const arr=[1,2,3]
// function logthing(str)
// {
//   console.log(str);
// }
// arr.forEach(logthing)

//classes
// class Animal
// {
//   constructor(name, legcount, speaks) {
//     this.name=name;
//     this.legcount=legcount;
//     this.speaks=speaks;

//   }
//   static //u can call class directly
//   speak()
//   {
//     console.log(this.speak)
//   }

// }
// let dog=new Animal("dog", 4,"boww")
// dog.speak();

// const user='{"name": "shorty", "age": 78, "gender":"male"}'
// const u=JSON.parse(user)
// console.log(u["gender"])

// const uer={
//   name: "sdjah",
//   gender: "female"

// }
// const str=JSON.stringify(uer)
// console.log(str)

//synchronous and async func
//const fs=require("fs");
// //filesystem module
// fs.readFile("a.txt", "utf-8", function(err, data)
// {
//   console.log(data);
// })
// console.log("hi there");
// let a=0;
// for(let i=0;i<100000;i++)
// {
//   a++;

// }
// console.log("hi there 2")

//promises
// var d=new Promise(function(onDone)
// {
//   onDone();
// });
// function callback()
// {
//   console.log(d);
// }
// d.then(callback)

//promises,callback
// function square(n)
// {
//   return n*n;
// }
// function cube(n)
// {
//   return n*n*n;
// }
// function sumofsomething(a, b, fn)
// {
//   let sq1=fn(a);
//   let sq2=fn(b);
//   return sq1+sq2;
// }
// //functional arguments
// let ans=sumofsomething(1,2,cubes);
// console.log(ans);

// function sumOfSquare(a,b)
// {
//   let sq1=square(a);
//   let sq2=square(b);
//   return sq1+sq2;
// }
// function sumOfcubes(a,b)
// {
//   let sq1=cube(a);
//   let sq2=cube(b);
//   return sq1+sq2;
// }
// let ans=sumOfSquare(1,2);
// let ans2=sumOfcubes(1,2);
//console.log(ans);

//async function-> to read a file. settimeout and readfile
// function ondone() {
//   console.log("hi there");
// }
// setTimeout(ondone, 1000);
// console.log("after set timeout");
//js thread run is idle

//promises-more readeble way to write

//http protocol

// const express = require("express"); //library
// const bodyParser = require("body-parser");
// const port = process.env.PORT ||3000;
// const app = express();

// //middleware
// app.use(bodyParser.json());

// app.post("/rout", function (req, res) {
//   //res.send("hello wo")
//   res.json({
//     name: "ghuip",
//     age: 21,
//   });
// });
// app.get("/", function (req, res) {
//   res.send("hello world");
// });

// app.listen(port, function () {
//   console.log(`example app listening on port ${port}`);
// });

//enviroment variables are independent

//express is the name of the library that helps to create http server
// const express=require("express")
// function sum(n)
// {
//   for(let i=1;i<n;i++)
//   {
//     return i;
//   }
// }
// const app=express();
// app.get("/", function(req, res)
// {
//   const n=req.query.n;
//   const ans=sum(n)
//   res.send(ans)
// })
// app.listen(3001)
// st express = require("express");
//const app = express();
// function sum(n) {
//   let ans = 0;
//   for (let i = 0; i < n; i++) {
//     ans = ans + i;
//   }
//   return ans;
// }
// app.get("/", function (req, res) {
//   const n = req.query.n;
//   const ans = sum(n);
//   res.send("hi your ans is" + ans);
// });
// app.listen(3002);

// const express=require("express")
// const app=express()
// var users=[{
//   name: "snhea",
//   kidney: [{
//     healthy: false

//   }]
// }]
// app.use(express.json)
// //get input we have is query parameters->req.query.n
// app.get("/", function(req, res)
// {
//   const johnk=users[0].kidney;
//   res.json({
//     johnk
//   })
// })
// //post
// app.post("/", function(req, res)
// {
//   const ishelathy=req.body.ishealthy;
//   users[0].kidney.push({
//     healthy: ishealthy
//   })
//   res.json({
//     msg: "Done!"
//   })
// })
// //put
// app.put("/", function(req,res)
// {
//   for(let i=0;i<users[0].kidney.length;i++)
//   {
//     users[0].kidney[i].healthy=true
//   }
//   res.json({})
// })
// //delete-> removing all unhealthy kidney
// app.delete("/", function(req, res){
//   const newkidney=[];
//   for(let i=0;i<users[0].kidney.length;i++)
//   {
//     if(users[0].kidney[i].healthy)
//     {
//       newkidney.push({
//         healthy: true
//       })
//     }
//   }
// })
// app.listen(3003)

// const express = require("express");
// const fs = require("fs");
// const app = express();
// app.get("/files/:fileName", function (req, res) {
//   const name = req.params.fileName;
//   console.log(name);
//   fs.readFile(name, "utf-8", function (err, data) {
//     console.log(data);
//     res.json({ data });
//   });
// });
// app.listen(3000);
// const express=require("express")
// const fs=require("fs")
// const app=express()
// app.get("/files/:filename", function(req, res)
// {
//   const name=req.params.filename
//   console.log(name)
//   fs.readFile(name, 'utf-8', function(err, data)
// {
//   console.log(data)
//   res.json({data})
// })
// })
// app.listen(3002)

//map, filter, arrow fns
//function sum(a, b){
//   return a+b;
// }

// const sum=(a, b)=>
// {
//   return a+b;
// }
// app.get("/", (req , res)=>
// {

// })
//given an array , give me back a new array in which every value is multiplied by 2
//[1,2,3,4,5]
//[2,3,4,6,8,10]
//const input=[1,2,3,4,5];
//solution
// const newarray=[]
// for(let i=0;i<input.length;i++)
// {
//   newarray.push(input[i]*3)
// }
// console.log(newarray)
//other solution
// function transform(i)
// {
//   return i*2;
// }
// const ans=input.map(transform)
// console.log(ans)

// const ans=input.map(function(i)
// {
//   return i*2;
// })
// console.log(ans)

//filtering
// const arr=[1,2,3,4,5]
// const newArr=[];
// for(let i=0;i<arr.length;i++)
// {
//   if(arr[i]%2==0)
//   {
//     newArr.push(arr[i])
//   }
// }
// console.log(newArr)
//filter
// const arr=[1,2,3,4,5]
// const ans=arr.filter(function filterlogic(n)
// {
//   if(n%2==0)
//   {
//     return true;
//   }
//   else{
//     return false;
//   }
// })
// const ans=arr.filter(filterlogic);
// yconsole.log(ans)

//middlewares
// const express=require("express");
// const app=express()
// app.get("/health-checkup", function(req, res)
// {
//   const username=req.headers.username;
//   const password=req.headers.password;
//   const kidneyid=req.query.kidneyid;
//     if(username!="sneha" || passord!="pass")
//     {
//       res.status(400).json({"mesg": "something up with your inputs"})
//       return
//     }
//     if(kidneyid!=1 || kidneyid!=2)
//      {
//       res.status(400).json({"mesg": "somehting up wiht your inputs"})
//       return
//      }
//      res.json({
//       mesg: "your kidney is fine"
//      })
//     })
//     app.listen(3003)

//middleware
// function usermiddleware(req, res, next)
// {
//   if(username!="sneha" && password!="pass")
//   {
//     res.status(403).json({
//       msg: "incorrect inputs"
//     })
//   }else{
//     next()
//   }
// }
// function kidneymiddleware(req, res, next)
// {
//   if(kidneyid!=1 && kidneyid!=2)
//   {
//     res.status(403).json({
//       msg:"incorrect inputs"
//     })
//   }
//   else{
//     next()
//   }
// }
// app.get("/health-checkup", usermiddleware, kidneymiddleware, function(req, res)
// {
//   res.send("your heart is healthy")
//})

// const express= require("express")
// const app=express()
//middlewares
// app.use(express.json())
// app.post("/health-checkup", function(req, res)
// {
// const kidneys=req.body.kidneys;
// const kidlen=kidneys.length;
// })
//global catches-end user if an exception occurs
//gives error messageand has 4 arguments
// app.use(function(err, req,res, next)
// {
//   res.json({
//     msg: "error occured"
//   })
// })
// app.listen(3000)

//zod
// const express= require("express")
// const zod=require("zod")
// const app=express()
// const schema=zod.array(zod.number())
// app.use(express.json())
// app.post("/health-checkup", function(req, res)
// {
//   const kidneys=req.body.kidneys;
//   const response=schema.safeParse(kidneys)
//   res.send({
//     response
//   }

//   )
// })
// app.listen(3000)

//authentication, fetch and database
//the fetch api
//1) hashing

// const express=require("express");
// const jwt=require("jsonwebtoken");
// const jwtPassord="123456";

// const app=express();
// app.use(express.json())
// const ALL_USERS=[
//   {
//     username: "sneha@gmail.com",
//     password: "123",
//     name: "sneha sharma"
//   },
//   {
//     username: "shreya@gmail.com",
//     password: "123345",
//     name: "shreya"
//   }
// ]
// function  userExists(username, password)
// {
// let userExists=false;
// for(let i=0;i<ALL_USERS.length;i++)
// {
//   if(ALL_USERS[i].username==username && ALL_USERS[i].password==password)
//   {
//     userExists=true;
//   }
// }
// return userExists;
// }
// app.post("/signin", function (req, res) {
//   const username=req.body.username;
//   const password=req.body.password;
//   if(!userExists(username, password))
//   {
//     return res.status(403).json({
//       msg: "user dosnt exists in our memory db",
//     })
//   }
//   var token=jwt.sign({ username: username}, "123456");
//   return res.json({
//     token,
//   })
// } )

// app.get("/users", function (req, res)
// {
//   const token=req.headers.authorization;
//   try{
//     const decoded=jwt.verify(token, jwtPassord);
//     const username=decoded.username;
//     res.json({
//       users: ALL_USERS.filter(function(value)
//     {
//       //return a list of users other than this username
//       if(value.username==username)
//       {
//         return false
//       }else{
//         return true
//       }
//     })
//     })
//   }
//   catch(err)
//   {
//     return res.status(403).json({
//       msg: "Invalid token",
//     })
//   }
//   }
// )
// app.listen(3003, () => {
//   console.log("Server running on http://localhost:3003");
// });

//mongoose
// const express = require("express");
// const mongoose = require("mongoose");
// mongoose.connect("mongodb://localhost:27017/");
// const app = express();
// app.use(express.json());
// const User = mongoose.model("Users", {
//   name: String,
//   email: String,
//   password: String,
// });
// app.post("/signup", function (req, res) {
//   const username = req.body.username;
//   const password = req.body.password;
//   const name = req.body.name;
//   const user = new User({
//     name: name,
//     email: username,
//     password: password,
//   });
// });

// user.save();

//decode, verify, generate
// const jwt=require("jsonwebtoken")
// const value={
//   name: "Rohit",
//   acountnumber: 123123
// }
// const token=jwt.generate(value, "secret")//this tokenhas been generated using this secret and hence this token can only be verified using the secret key
// console.log(token)


// /const jwt=require('jsonwebtoken')
// const jwtPassord="secret"
// const zod =require("zod")
// const emailSchema=zod.string().email();
// const passwordSchema=zod.string().min(6);
// function signjwt(username, password)
// {
//   const usernameResponse=emailSchema.safeParse(username);
//   const passwordResponse=passwordSchema.safeParse(password)
//   if(!usernameResponse.sucess || !passwordResponse.sucess)
//   {
//     return null;
//   }
//   const signature=jwt.sign({
//     username
//   }, jwtPassord)
//   return signature;
// }
// const ans=signjwt("sneha", "qwere")
// console.log(ans)

// function verifyJwt(token)
// {
// const decoded=jwt.verify(token)
// }
// function decodeJwt(token)
// {
//   const decoded=jwt.decode(token)
//   if(decoded)
//   {
//     return true;
//   }
//   else{
//     return false;
//   }
// }

//dom introduction


//react
// import {useState} from "react"
// function App()
// {
//   const [count, setCount]=useState(0)
//   function onClickHandler()
//   {
//     setCount(count+1)
//   }
//   return (
//     <div>
//       <button onClick={onClickHandler}>Counter  {count}</button>
//     </div>
//   )
// }
// function CustomButton(props)
// {
//   return <button>
//     Counter {props.count}
//   </button>
// }
// export default App


// import {useState} from "react"
// function App()
// {
//   const [count, setCount]=useState(0)
//   function onClickHandler()
//   {
//     setCount(count+1)
//   }
//   return (
//     <div>
//       <CustomButton count={count} setCount={setCount}></CustomButton>

//     </div>
//   )
// }
// function CustomButton(props)
// {
//   {
//     function onClickHandler()
//     {
//       props.setCount(props.count+1)
//     }
//   }
//   return <button onClick={onClickHandler}>
//     Counter {props.count}
//   </button>
// }
// export default App

// import { useState } from "react";

// // Define a simple Todo component
// function Todo({ title, description }) {
//   return (
//     <div>
//       <h2>{title}</h2>
//       <p>{description}</p>
//       <hr />
//     </div>
//   );
// }

// function App() {
//   const [todos, setTodos] = useState([
//     {
//       title: "Go to gym",
//       description: "go to gym from 7-9",
//       completed: false,
//     },
//     {
//       title: "Do homework",
//       description: "complete math assignment",
//       completed: false,
//     },
//     {
//       title: "Buy groceries",
//       description: "milk, eggs, and bread",
//       completed: false,
//     },
//   ]);

//   return (
//     <div>
//       {todos.map((todo, index) => (
//         <Todo
//           key={index}
//           title={todo.title}
//           description={todo.description}
//         />
//       ))}
//     </div>
//   );
// }

// export default App;
// 772605315188-70a99ue3ttsgc5al4lja96s1q6r3nraf.apps.googleusercontent.com

