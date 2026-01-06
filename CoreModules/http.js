const http = require('http')

http.createServer(function(req,res){
    res.write("hello node js")
    res.end()
}).listen(8000 , ()=>{                    //callback function, port no
console.log("Api running");

})              


// port setting for browser show

