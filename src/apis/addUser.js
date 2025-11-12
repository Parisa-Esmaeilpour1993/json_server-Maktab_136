import { BASE_URL, endpoints } from "../constants/baseUrl";

export async function addUser(user) {
  const response = await fetch(`${BASE_URL}/${endpoints.users}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });
  const data = await response.json();
  console.log(data);
  return data;
}
