import { El } from "../../utils/el";
import { loadUsers } from "../table/loadUsers";

export function Sort() {
  return El({
    element: "select",
    innerText: "Sort",
    children: [
      El({
        element: "option",
        value: "",
        innerText: "Default",
      }),
      El({
        element: "option",
        value: "name",
        innerText: "Name",
      }),
      El({
        element: "option",
        value: "age",
        innerText: "Age",
      }),
    ],
    eventListener: [
      {
        event: "change",
        callback: (e) => {
          const value = e.target.value;
          loadUsers("", value);
        },
      },
    ],
  });
}
