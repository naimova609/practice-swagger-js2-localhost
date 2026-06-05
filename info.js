let user = JSON.parse(localStorage.getItem("userInfo"));
let box = document.querySelector(".box");
const urlImage = "https://to-dos-api.softclub.tj/images";

box.innerHTML = `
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
<p><b>ID:</b>${user.id}</p>
<h3><b>Name:</b>${user.name}</h3>
<h5><b>Description:</b>${user.description}</h5>
<button class="back">Back</button>
`;

let back = box.querySelector(".back");
back.onclick = () => {
  location = "./index.html";
};
