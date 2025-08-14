const listel = document.querySelector(".list");

const updateUi = function (data) {
  listel.innerHTML = "";
  data.forEach((tour) => {
    let li = document.createElement("li");
    li.classList.add("item");
    let link = document.createElement("a");
    link.href = "#";
    link.classList.add("link");
    li.append(link);
    let img = document.createElement("img");
    img.src = tour.image;
    img.alt = tour.title;

    let title = document.createElement("h2");
    title.textContent = tour.title;
    let desc = document.createElement("p");
    desc.textContent = tour.desc;
    link.append(img, title, desc);
    listel.append(li);
  });
};

export default updateUi;
