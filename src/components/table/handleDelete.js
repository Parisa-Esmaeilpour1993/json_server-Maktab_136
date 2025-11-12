import { deleteUsers } from "../../apis/deleteUser";

export async function handleDelete(id) {
  try {
    await deleteUsers(id);
  } catch (error) {
    console.log(error);
  }
}
