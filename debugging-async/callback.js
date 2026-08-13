function greet(name, callback){
    console.log("Hello " + name);
    callback();
}

function completed() {
    console.log("Task completed");
}

greet("Ayush", completed)