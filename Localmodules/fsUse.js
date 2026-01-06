const functions = require('./fs')
functions.create();
functions.write();
// functions.read();


// async await


// const functions = require('./LocalModuleAsyncWait')
// async function run() {
//     try {
//         await functions.create();
//         await functions.write();
//         await functions.read();
//     } catch (err) {
//         console.error(err);
//     }
// }

// run()