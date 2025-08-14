

const URL = "https:json-api.uz/api/project/tours/tours" 

const getData = async ()=> {
    let data = null
    let error = null
    
    try {
        let response = await fetch(URL, {
            method: "POST",
            headers: {
                "Content-Type": "Application/json",
            },
            body: {
                title: "Ostona",
                desc: "sdfds dsg  fgh  hgjf ",
                image: ""
            }
        })
        if(!response.ok) {
            throw new Error("Xatolik bor: " + response.status)

        }
        let res = await response.json()
        data = res

    } catch (err) {
        error = err.message 

    }
    return {data, error}
};

export default getData