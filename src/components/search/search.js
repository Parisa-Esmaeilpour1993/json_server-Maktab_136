import { El } from "../../utils/el";
import { loadUsers } from "../table/loadUsers";

export function Search() {
  return El({
    element: "input",
    className:
      "w-1/2 p-2 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-blue-400",
    name: "search",
    placeholder: "search...",
    eventListener: [
      {
        event: "input",
        callback: async (e) => {
          const query = e.target.value.trim();
          await loadUsers(query);
        },
      },
    ],
  });
}
