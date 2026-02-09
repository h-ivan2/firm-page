const express=require('express')
const app=express()
const path=require('path')

const PORT=8080 ;

app.use(express.static(path.join(__dirname, "..")));

app.get("/" ,(req,res) =>{
    res.sendFile(path.join(__dirname,"..","index.html"));
});

app.listen(PORT, "0.0.0.0",()=>{
    console.log(`Server running on port ${PORT}`)
})