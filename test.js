/*console.log("Hello World !");

setTimeout(() =>{
    console.log("end")
},2000);

setTimeout(() =>{
    console.log("waiting")
},1000)                      

console.log("processing");


i =0;
while(i<1000000){
    i++
}
console.log("blocking code");
*/

import add from "./utils.js"
import {multiply,div} from "./utils.js"

const output = add(2, 3);

console.log("output", output);
console.log("multiply", multiply(6,3));
console.log("div", div(6,3));

function nakul(){
    console.log("Yo nakul");
}

const readFile = () =>{
    console.log("~ readfile ~ started:")
    
    const content = fs.readFileSync("file.txt", utf-8)
    console.log("~ readfile ~ content:",content);

    fs.writeFileSync
}