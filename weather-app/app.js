const request = require('request')

const url = 'https://api.weatherstack.com/current?access_key=3da2e9014170edb659fed53d5408dd87&query=37.8267,-122.4233&units=f'
request({url :url, json: true}, (error, response)=> {
    // console.log("It is currently" + response.body.current.temperature + "degree out. There is a " + response.body.current.precip + "% chance of rain")
    console.log( response.body.current.weather_descriptions[0] +" it is currently" + response.body.current.temperature + " degree out .It feel like " + response.body.current.feelslike + "degrees out")
    // console.log(response.body.current)
    // console.log(response)
//     const data = JSON.parse(response.body)
//     console.log(data.current)
})

const geocodeURL = ""











// console.log("Starting")

// setTimeout(() => {
//     console.log('2 Second Timer')
// },2000)

// setTimeout(() => {
//     console.log('0 Second Timer')
// },0)

// console.log("Stopping")