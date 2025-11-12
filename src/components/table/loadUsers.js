import { getUsers } from "../../apis/getUsers";
import { El } from "../../utils/el";
import { handleDelete } from "./handleDelete";
import { handleEdit } from "./handleEdit";

const PAGE_LIMIT = 5;
let currentQuery = "";
let currentSort = "";
let currentPage = 1;
let totalPages = 1;

export async function loadUsers(query, sort, page) {
  if (query !== undefined) {
    currentQuery = query.trim();
    currentPage = 1;
  }

  if (sort !== undefined) {
    currentSort = sort.trim();
    currentPage = 1;
  }

  if (page !== undefined) {
    currentPage = page;
  }

  const { data, total } = await getUsers(
    currentQuery,
    currentSort,
    currentPage,
    PAGE_LIMIT
  );

  totalPages = total > 0 ? Math.ceil(total / PAGE_LIMIT) : 1;

  if (data.length === 0 && total > 0 && currentPage > totalPages) {
    currentPage = totalPages;
    await loadUsers(undefined, undefined, currentPage);
    return;
  }

  const tbody = document.getElementById("tbody");
  tbody.innerHTML = "";

  data.forEach((user) => {
    const tr = El({
      element: "tr",
      className: "",
      children: [
        El({
          element: "td",
          className: "py-2 px-8",
          innerText: user.name,
        }),
        El({
          element: "td",
          className: "py-2 px-8",
          innerText: user.age,
        }),
        El({
          element: "td",
          className: "py-2 px-8 flex items-center justify-center gap-2",
          children: [
            El({
              element: "button",
              innerText: "delete",
              className: "px-2 py-1 border rounded-lg border-none bg-red-500",
              eventListener: [
                {
                  event: "click",
                  callback: async () => {
                    await handleDelete(user.id);
                    await loadUsers();
                  },
                },
              ],
            }),
            El({
              element: "button",
              innerText: "edit",
              className: "px-2 py-1 border rounded-lg border-none bg-green-500",
              eventListener: [
                {
                  event: "click",
                  callback: (e) => handleEdit(e, user),
                },
              ],
            }),
          ],
        }),
      ],
    });
    tbody.append(tr);
  });

  updatePaginationControls();
}

export function goToPreviousPage() {
  if (currentPage > 1) {
    loadUsers(undefined, undefined, currentPage - 1);
  }
}

export function goToNextPage() {
  if (currentPage < totalPages) {
    loadUsers(undefined, undefined, currentPage + 1);
  }
}

function updatePaginationControls() {
  const info = document.getElementById("pagination-info");
  if (info) {
    info.innerText = `Page ${
      totalPages === 0 ? 0 : currentPage
    } of ${totalPages}`;
  }

  const prevButton = document.getElementById("pagination-prev");
  if (prevButton) {
    prevButton.disabled = currentPage <= 1 || totalPages <= 1;
  }

  const nextButton = document.getElementById("pagination-next");
  if (nextButton) {
    nextButton.disabled = currentPage >= totalPages || totalPages <= 1;
  }
}
