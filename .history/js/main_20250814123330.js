import getData from "./getData.js";
import postData from "./postData.js";
import updateUi from "./updateUi.js";

let {data, error} = await getData()
updateUi(data.data)
postData()
