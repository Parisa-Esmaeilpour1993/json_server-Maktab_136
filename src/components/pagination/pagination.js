import { El } from "../../utils/el";
import { goToNextPage, goToPreviousPage } from "../table/loadUsers";

export function Pagination(){
    return El({
        element: "div",
        className: "w-1/2 flex items-center justify-between -mt-4",
        children: [
            El({
              element: "button",
              id: "pagination-prev",
              innerText: "Prev",
              className: "px-4 py-2 bg-gray-200 rounded disabled:opacity-50",
              eventListener: [
                {
                  event: "click",
                  callback: () => {
                    goToPreviousPage();
                  },
                },
              ],
            }),
            El({
              element: "span",
              id: "pagination-info",
              innerText: "Page 1 of 1",
            }),
            El({
              element: "button",
              id: "pagination-next",
              innerText: "Next",
              className: "px-4 py-2 bg-gray-200 rounded disabled:opacity-50",
              eventListener: [
                {
                  event: "click",
                  callback: () => {
                    goToNextPage();
                  },
                },
              ],
            }),
          ],
    })
}