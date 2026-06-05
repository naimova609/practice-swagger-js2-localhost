let url = "https://to-dos-api.softclub.tj/api/to-dos";
let box = document.querySelector(".box");
let form = document.querySelector(".form");

form.onsubmit = async (e) => {
  e.preventDefault();
  try {
    let { data } = await axios.post(url, {
      name: form["name"].value,
    });
    location = "./index.html";
  } catch (error) {
    console.log(error);
  }
};
