import { BASE_URL, endpoints } from "../constants/baseUrl";

export async function getUsers(query = "", sort = "", page = 1, limit = 5) {
  let url = `${BASE_URL}/${endpoints.users}?_page=${page}&_limit=${limit}`;

  if (query !== "") {
    url += `&name_like=${query}`;
  }

  if (sort !== "") {
    url += `&_sort=${sort}&_order=asc`;
  }

  const response = await fetch(url);
  const total = Number(response.headers.get("X-Total-Count") ?? "0");
  const data = await response.json();
  console.log(data);

  return { data, total };
}
