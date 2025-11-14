import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';


// --> \ on Windows
// --> / on POSIX

// get local address
// import.meta.url -> file:///C:/GrindBuffer/review/path/main.js

// basename -> main.js
// extaname -> .js, .txt, .pdf, .docs
// directory name
// root
// name

// console.log(path.parse(import.meta.url));
// console.log(path.join('./test', 'new'));

console.log(fileURLToPath(import.meta.url)) // -> C:\GrindBuffer\review\path\main.js
console.log(pathToFileURL(fileURLToPath(import.meta.url))) // we cant passed raw stirng here like this C:\GrindBuffer\review\path\main.js  

