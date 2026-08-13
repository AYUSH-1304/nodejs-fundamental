const fs = require("fs");

console.log("Start");

fs.readFile("notes.txt", "utf8",(err, data) => {
    if (err){
        console.log("Error: ",err.message);
        return;
    }

    console.log("File Content: ",data);
});

console.log("End")