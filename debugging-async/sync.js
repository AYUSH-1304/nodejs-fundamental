const fs = require("fs")

console.log("Start");
const data = fs.readFileSync("notes.txt", "utf8");

console.log("file Content:",data)
 console.log("End");