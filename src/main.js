import "../src/styles/style.css";
import { getUsers } from "./apis/getUsers";
import { Home } from "./components/home/home";

const app = document.getElementById("app");
app.append(Home());
getUsers();
