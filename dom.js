import { delUser } from "./api.js";
let box = document.querySelector(".box");
let add = document.querySelector(".add");
const urlImage = "https://to-dos-api.softclub.tj/images";


add.onclick = () => {
  location = "add.html";
};

export async function show(users) {
  users.forEach((user) => {
    let div = document.createElement("div");
      div.innerHTML = `
        <p><b>Id:</b>${user.id}</p>
    <h3><b>Name:</b>${user.name}</h3>
        ${user.images
          ?.map(
            (img) => `
              <img
                src="${urlImage}/${img.imageName}"
                alt=""
              >
            `,
          )
          .join("")}
    <button class="delete">Delete</button>
    <button class="edit">Edit</button>
    <button class="info">Info</button>
        `;
    let edit = div.querySelector(".edit");
      let deleteBtn = div.querySelector(".delete");
      let info = div.querySelector(".info");
      deleteBtn.onclick = () => {
           delUser(user.id)
      }
    info.onclick = () => {
      localStorage.setItem(
        "userInfo",
        JSON.stringify({
          id: user.id,
          name: user.name,
          description: user.description,
          images: user.images,
        }),
      );
      location = "./info.html";
    };
    edit.onclick = () => {
      localStorage.setItem(
        "editUser",
        JSON.stringify({
          id: user.id,
          name: user.name,
          description: user.description,
          images: user.images,
        }),
      );
      location = "edit.html";
    };
    box.append(div);
  });
}
