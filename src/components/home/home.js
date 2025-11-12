import { El } from "../../utils/el";
import { Form } from "../form/form";
import { Pagination } from "../pagination/pagination";
import { Search } from "../search/search";
import { Sort } from "../sort/sort";
import { Table } from "../table/table";

export function Home() {
  return El({
    element: "div",
    className:
      "flex items-center justify-center flex-col overflow-y-auto gap-8",
    children: [Search(), Sort(), Form(), Table(), Pagination()],
  });
}
