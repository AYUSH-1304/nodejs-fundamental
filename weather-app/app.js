const request = require('request')
const geocode = require('./geocode')

// const url = 'https://api.weatherstack.com/current?access_key=3da2e9014170edb659fed53d5408dd87&query=37.8267,-122.4233&units=f'
// request({url :url, json: true}, (error, response)=> {
//     // console.log("It is currently" + response.body.current.temperature + "degree out. There is a " + response.body.current.precip + "% chance of rain")
//     if (error) {
//        console.log("Unable to connect to weather services")
//     }else if (response.body.error){
//         console.log("Unable to find location")
//     } else{
//         console.log( response.body.current.weather_descriptions[0] +" it is currently" + response.body.current.temperature + " degree out .It feel like " + response.body.current.feelslike + "degrees out")
//     }
  
    // console.log(response.body.current)
    // console.log(response)
//     const data = JSON.parse(response.body)
//     console.log(data.current)
// })


// Geocoding 
// const geocodeURL = "https://api.geoapify.com/v1/geocode/search?text=Ajmer%2C%20Rajasthan&apiKey=47f1261fc6a6409bb5e34ef68756bb51"

// request({ url:geocodeURL, json:true}, (error,response) => {
//     if (error) {
//         console.log("Unable to connect to location service!")
//     }else if(response.body.features.length === 0){
//         console.log("Unable to find location. Try another search")
//     } else {
//         const latitude = response.body.features[0].geometry.coordinates[1]
//         const longitude = response.body.features[0].geometry.coordinates[0]
//         console.log(latitude, longitude)
//     }
    
// })


// const geocode = (address,callback) => {
//     const url = "https://api.geoapify.com/v1/geocode/search?text=" + address +"%2C%20Rajasthan&apiKey=47f1261fc6a6409bb5e34ef68756bb51"
//     request({url: url,json: true},(error, response) =>{
//         if (error){
//             callback("Unable to connect to location service!",undefined)
//         }else if (response.body.features.length === 0){
//             callback("Unable to find location .try another search",undefined)
//         }else {
//             callback(undefined,{
//                 latitude: response.body.features[0].geometry.coordinates[1],
//                 longitude: response.body.features[0].geometry.coordinates[0],
//                 location: response.body.features[0].properties.city
//             })
//         }
//     })
// }
geocode("Ajmer", (error,data) => {
    console.log("Error",error)
    console.log("Data",data)
})






// console.log("Starting")

// setTimeout(() => {
//     console.log('2 Second Timer')
// },2000)

// setTimeout(() => {
//     console.log('0 Second Timer')
// },0)

// console.log("Stopping")