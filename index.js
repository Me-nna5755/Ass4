

import express from "express";
import fs from "fs";
const app = express();
app.use(express.json());
const filepath = "./file.json";




//1 post
app.post("/add-user", (req, res) => {
  const newuser = req.body; //هياخد بيانات من  body postman

  fs.readFile(filepath, "utf8", (err, data) => {
    if (err) { //هيقرا بيانات من فايل لو  في هيطبعه
      console.log(err);
      return res.json({ message: "Error reading file" });
    }

    const users = JSON.parse(data || "[]");  //بيرجع نص ك string بس احنا بنشتغل عليه كarry وهنل لو داتا موجودخ يطلعها غير كدخ يظهر ارري فاضي

    const emailExists = users.find(     // 
      (user) => user.email === newuser.email
    );

    if (emailExists) {
      return res.json({ message: "Email already exists" });
    }

    users.push(newuser);

    fs.writeFile(filepath, JSON.stringify(users), (err) => {
      if (err) {
        return res.json({ message: "Error writing file" });
      }

      res.json({
        message: "User added successfully",
        user: newuser,
      });
    });
  });
});

///2 putch
app.patch("/updata-byid/:id",(req,res)=>{
     let {id} =req.params
     const updatauser=req.body
     fs.readFile(filepath,"utf8",(err,data)=>{
          if (err) {
               console.log(err);
               return res.json({ message: "Error read file" })
          }
          const users =JSON.parse(data ||" []")

          const userindex =users.findIndex((user)=>
               user && user.id == id
          )
          if (userindex===-1) {
               return res.json({ message: "User not found" })

          }
            users[userindex] = {
      ...users[userindex],
      ...updatauser
    };


    fs.writeFile(filepath, JSON.stringify(users), (err) => {
      if (err) {
        return res.json({ message: "Error updata file" });
      }

      res.json({
        message: "User  updata successfully",
        user: updatauser,
      })
    })
     })
  
})
/////////3 delete

app.delete("/delete-byid/:id",(req,res)=>{
     let {id} =req.params

     fs.readFile(filepath,"utf8",(err,data)=>{
          if (err) {
               console.log(err);
               return res.json({ message: "Error delete file" })
          }
          const users =JSON.parse(data ||" []")

          const userindex =users.findIndex((user)=>
               user && user.id == id
          )
          if (userindex===-1) {
               return res.json({ message: "User not found" })

          }
        
const userdeleted = users.splice(userindex, 1)


    fs.writeFile(filepath, JSON.stringify(users), (err) => {
      if (err) {
        return res.json({ message: "Error deleted file" });
      }

      res.json({
        message: "User  deleted successfully",
        user: userdeleted[0],
      })
    })
     })
  
})

///////4 get-byname

app.get("/get-byname",(req,res)=>{
     let {name} =req.body
//  let {name} =req.query => localhost:3000/get-byname?name=ali
     fs.readFile(filepath,"utf8",(err,data)=>{
          if (err) {
               console.log(err);
               return res.json({ message: "Error found file" })
          }
          const users =JSON.parse(data || "[]")

          const user =users.find((user)=>
               user && user.name == name
          )
          if (!user) {
               return res.json({ message: "User not found" })

          }
      res.json({
        message: "User  found successfully",
        user: user,
      })
    })
     })


  ///////5 get-alluser

  app.get("/get-alluser",(req,res)=>{
   
     fs.readFile(filepath,"utf8",(err,data)=>{
          if (err) {
               return res.json({ message: "Error read file" })
          }
          const users =JSON.parse(data ||" []")


      res.json({
        message: "User  updata successfully",
        user: users,
      })
    })
     })


////// 6 filter-user


  app.get("/filter-user",(req,res)=>{
   const {minage} =req.body
     fs.readFile(filepath,"utf8",(err,data)=>{
          if (err) {
               return res.json({ message: "Error read file" })
          }
          const users =JSON.parse(data ||" []")
           const filteruser = users.find((user)=>
               user && user.age === Number(minage)
          )
          

      res.json({
        message: "User  updata successfully",
        user: filteruser,
      })
    })
     })

//////7 get-userbyid

  app.get("/get-userbyid/:id",(req,res)=>{
   let {id}= req.params
     fs.readFile(filepath,"utf8",(err,data)=>{
          if (err) {
               return res.json({ message: "Error read file" })
          }
          const users =JSON.parse(data ||" []")
            const user =users.find((user)=> user && user.id == id )
            
    if (!user) {
      return res.json({ message: "User not found" });
    }


      res.json({
        message: "User  found successfully",
        user: user,
      })
    })
     })






app.listen(3000, () => {
  console.log("Server running on port 3000");
});