import { El } from "../../utils/el.js";
import { handleSubmit } from "../table/handleSubmit.js";
export function Form() {
  return El({
    element: "form",
    className: "p-8 border border-gray-300 rounded-lg flex flex-col gap-4 ",
    children: [
      El({
        element: "input",
        className:
          "w-full p-2 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-blue-400",
        name: "name",
        placeholder: "enter your name...",
      }),
      El({
        element: "input",
        className:
          "w-full p-2 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-blue-400",
        name: "age",
        placeholder: "enter your age...",
      }),
      El({
        element: "button",
        className: "w-full rounded-lg text-white bg-blue-600 text-center p-2",
        innerText: "Submit",
        type: "submit",
      }),
    ],
    eventListener: [{ event: "submit", callback: handleSubmit }],
  });
}
