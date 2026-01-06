// console.log("hello node js");
const fs = require('fs')

fs.mkdir('myFolder',(err)=>{
    if(err)throw err
    console.log('data add');
    
})
 
// fs.writeFile('myFolder/text.txt' , 'Hello nodejs',(err) =>{
//     if(err) throw err
//     console.log('data add');
    
// })

// node space tab for running

// fs.appendFile('myFolder/text.txt',"\nHelloo Express js", (err)=>{
//     if(err) throw err;
//     console.log("data updated");
    
// })

// fs.readFile('myFolder/text.txt', 'utf8',(err,data) =>{
//     if(err) throw err;
//     console.log(data);
// })

// fs.unlink('myFolder/text.txt', (err) => {
//     if(err)throw err
//     console.log("file deleted");
    
// })

// fs.rmdir("myFolder",(err) => {
//     if(err)throw err
//     console.log("folder deleted");
    
// })

// readfile , readfilesync    ====difference

// readfile  = asunchronous

// callback function error handling
// 


// readfilesync ====synchronous

// error handling try catch 


// ====  SECOND MODULE=======


// http
// create server
// request and response handle cheyan
