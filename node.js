const express = require("express")
const app = express()
const port = 5000;
const mysql = require("mysql")

const db = mysql.createConnection({
    host:"localhost",
    database:"node_db",
    user:"root",
    password:""
})

app.get("/api/products",(req,res)=>{
    const sql = "SELECT * FROM products"
db.query(sql,(err,data)=>{
    if(err){
        return res.json(err)
    }
    else{
        return res.json(data)
    }
})
})

app.get('api/products/:id',(req,res)=>{
   const id = req.params.id
   const sql = "SELECT * FROM products where ID = ?"
   db.query(sql , [id],(err,data)=>{
    if(err){
        return res.json(err)
    }
    else{
        return res.json(data)
    }
   })

})

app.put("/api/products/:id",(req,res)=>{
const id = req.params.id;
const sql="Update products set title = ?,brand =?, price =?, description =? where id = ?";
 const Values =[
    req.body.title,
    req.body.brand,
    req.body.price,
    req.body.description,
 ]
 db.query(sql , [...Values,id],(err,data)=>{
   if(err){
        return res.json({message : "faild to add product",err})
    }
    else{
        return res.json({message : "the product add",data})
    } 
 })
})

app.use(express.json());
app.post('/api/products',(req,res)=>{
 const sql ="Insert Into product (title,brand,price,description) Vlues (?)"
 const Values =[
    req.body.title,
    req.body.brand,
    req.body.price,
    req.body.description,
 ]
 db.query(sql,[Values],(err,data)=>{
    if(err){
        return res.json({message : "faild to add product",err})
    }
    else{
        return res.json({message : "the product add",data})
    }
 })
})

app.delete('/api/products/:id',(req,res)=>{
    const id = req.params.id
    const sql ="Delete From where id = ?"
    db.query(sql,[id],(err,data)=>{
        if(err){
        return res.json({message : "faild to add product",err})
    }
    else{
        return res.json({message : "the product deleted",data})
    }
    })
})
app.get("/",(req,res)=>{
res.send("welcome to expressJS Revition")
})

app.listen(port,()=>{
    console.log("server is running ...")
})