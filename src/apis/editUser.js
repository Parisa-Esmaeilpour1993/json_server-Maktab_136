import { BASE_URL, endpoints } from "../constants/baseUrl";

export async function editUser(id, updatedData) {
  const response = await fetch(`${BASE_URL}/${endpoints.users}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedData),
  });
  const data = await response.json();
  console.log(data);
  return data;
}
