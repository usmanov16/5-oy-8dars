import getData from "./getData.js";

let data = await 

const Url = "https://json-api.uz/api/project/car-rental/cars"

async function url() {
    try {
        let response = await fetch(Url)
        console.log(response);
        
        let data = await response.json()
        console.log(data.data);
        
    } catch (error) {
        console.log(error);
        
    }
}

url()