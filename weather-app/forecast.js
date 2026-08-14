const request = require('request')

const forecast = (latitude, longitude, callback) => {

    const url = 'http://api.weatherstack.com/current?access_key=YOUR_API_KEY&query='
        + latitude + ',' + longitude + '&units=f'

    request({ url: url, json: true }, (error, response) => {

        if (error) {
            return callback('Unable to connect to weather service!', undefined)
        }

        if (response.body.error) {
            return callback('Unable to find location!', undefined)
        }

        const current = response.body.current

        const message =
            current.weather_descriptions[0] +
            '. It is currently ' +
            current.temperature +
            ' degrees out. There is a ' +
            current.precip +
            '% chance of rain.'

        callback(undefined, message)
    })
}

module.exports = forecast




// const url = 'https://api.weatherstack.com/current?access_key=3da2e9014170edb659fed53d5408dd87&query=37.8267,-122.4233&units=f'
// request({url :url, json: true}, (error, response)=> {
//     // console.log("It is currently" + response.body.current.temperature + "degree out. There is a " + response.body.current.precip + "% chance of rain")
//     if (error) {,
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