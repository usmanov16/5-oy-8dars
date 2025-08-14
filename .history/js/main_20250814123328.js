import getData from "./getData.js";
import updateUi from "./updateUi.js";

let {data, error} = await getData()
updateUi(data.data)
pos
