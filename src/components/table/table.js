import { El } from "../../utils/el";
import { loadUsers } from "./loadUsers";

export function Table() {
  loadUsers();
  return El({
    element: "table",
    className: " w-1/2 border border-blue-300",
    children: [
      El({
        element: "thead",
        className: "bg-blue-200",
        children: [
          El({
            element: "tr",
            className: "",
            children: [
              El({
                element: "th",
                className: "py-2",
                innerText: "name",
              }),
              El({
                element: "th",
                className: "py-2",
                innerText: "age",
              }),
              El({
                element: "th",
                className: "py-2",
                innerText: "operation",
              }),
            ],
          }),
        ],
      }),
      El({
        element: "tbody",
        id: "tbody",
      }),
    ],
  });
}
