const request = require("request")
const geocode = (address,callback) => {
    const url = "https://api.geoapify.com/v1/geocode/search?text=" + address +"%2C%20Rajasthan&apiKey=47f1261fc6a6409bb5e34ef68756bb51"
    request({url: url,json: true},(error, response) =>{
        if (error){
            callback("Unable to connect to location service!",undefined)
        }else if (response.body.features.length === 0){
            callback("Unable to find location .try another search",undefined)
        }else {
            callback(undefined,{
                latitude: response.body.features[0].geometry.coordinates[1],
                longitude: response.body.features[0].geometry.coordinates[0],
                location: response.body.features[0].properties.city
            })
        }
    })
}

module.exports = geocode
// geocode("Ajmer", (error,data) => {
//     console.log("Error",error)
//     console.log("Data",data)
// })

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