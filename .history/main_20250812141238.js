const Url = "https://json-api.uz/api/project/car-rental/cars"

async function url() {
    try {
        let response = await fetch(url)
        console.log(response.ok);
        
    } catch (error) {
        console.log(error);
        
    }
}

url()