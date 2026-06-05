const url = "https://to-dos-api.softclub.tj/api/to-dos";
import { show } from "./dom.js";

export async function get() {
  try {
    let { data } = await axios.get(url);
    show(data.data);
  } catch (error) {
    console.log(error);
  }
}

export async function delUser(id) {
  try {
    await axios.delete(`${url}?id=${id}`);
    get();
  } catch (error) {
    console.log("====================================");
    console.log(error);
    console.log("====================================");
  }
}
