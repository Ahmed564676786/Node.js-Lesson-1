const express = require('express');
const __port = 3000;
const app = express();


app.use('/students',(req,res,next)=>{

    res.send('hello world');
})


app.listen(__port,()=>{

    console.log(`Server is running at ${__port}`);
});

