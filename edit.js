let user = JSON.parse(localStorage.getItem("editUser"));
let url = "https://to-dos-api.softclub.tj/api/to-dos";

let form = document.querySelector(".form");
form["name"].value = user.name;
form["description"].value = user.description;
form.onsubmit = async (e) => {
  e.preventDefault();
  try {
    await axios.put(url, {
      id: user.id,
      name: form["name"].value,
      description: form["description"].value,
    });
    location = "./index.html";
  } catch (error) {
    console.log(error);
  }
};
