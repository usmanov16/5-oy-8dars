const URL = "https:json-api.uz/api/project/tours/tours";

const postData = async () => {
  let data = null;
  let error = null;

  try {
    let response = await fetch(URL, {
      method: "POST",
      headers: {
        "Content-Type": "Application/json",
      },
      body: JSON.stringify({
        title: "Ostona",
        desc: "sdfds dsg  fgh  hgjf ",
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcrMru-GhpBGlIs05FORZt5boA29Nai78ZLg&s",
      },)
    });
    if (!response.ok) {
      throw new Error("Xatolik bor: " + response.status);
    }
    let res = await response.json();
    data = res;
  } catch (err) {
    error = err.message;
  }
  return { data, error };
};

export default postData;