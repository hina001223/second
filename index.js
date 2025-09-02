const http= require("http");
 const server=http.createServer((req,res)=>{
    
    const url =req.url;
    if(url==="/"){
      res.end("welcome to here")
    }
   
    else if(url==="/home"){
      res.end("welcome to our home page")
    }
    else if(url==="/home/about"){
      res.end("welcome to  about and this was my third page")
    }
    else if(url==="/home/about/page"){
      res.end("welcome to page")
    }
    else if(url==="/home/about/page/contact")
      res.end("welcome to contact")
  })
 PORT=4000;
 server.listen(PORT,()=>console.log('server is connected'));