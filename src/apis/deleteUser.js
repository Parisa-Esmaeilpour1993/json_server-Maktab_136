import { BASE_URL, endpoints } from "../constants/baseUrl";

export async function deleteUsers(id) {
  const response = await fetch(`${BASE_URL}/${endpoints.users}/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();
  console.log(data);
  return data;
}
