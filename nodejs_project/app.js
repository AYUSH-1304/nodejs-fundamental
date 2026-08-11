const validator = require('validator')
const chalk = require("chalk")
const fs = require("fs")
// const name1 = require('./utils.js')
const add = require('./utils.js')
const getNotes = require('./notes.js')

fs.writeFileSync('notes.txt', 'My name is Ayush.')
fs.appendFileSync('notes.txt',  ' I live in Bhilwara' )

const name = "Ayush"
console.log(name)
// console.log(name1)

const sum = add(4,-2)
console.log(sum)

const msg = getNotes()
console.log(msg)

console.log(validator.isEmail('andrew@example.com'))
console.log(validator.isEmail('andrewexample.com'))

console.log(validator.isURL('https://www.npmjs.com'))

const greenMsg = chalk.red.bgYellow.bold.inverse('Success!')
console.log(greenMsg)