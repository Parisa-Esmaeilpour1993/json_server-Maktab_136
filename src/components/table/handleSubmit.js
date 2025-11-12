import { addUser } from "../../apis/addUser";
import { editUser } from "../../apis/editUser";
import { loadUsers } from "./loadUsers";

export async function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;

  const nameInput = form.querySelector('input[name="name"]');
  const ageInput = form.querySelector('input[name="age"]');

  const name = nameInput.value.trim();
  const age = ageInput.value.trim();

  if (!name || !age) {
    alert("Please fill in all fields");
    return;
  }

  const payload = { name, age: Number(age) };
  const editingId = form.dataset.editingId ?? "";
  const hasEditingId = editingId.trim() !== "";

  try {
    if (hasEditingId) {
      await editUser(editingId, payload);
      alert("User updated successfully!");
    } else {
      await addUser(payload);
      alert("User created successfully!");
    }

    form.reset();
    delete form.dataset.editingId;

    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) {
      submitButton.innerText = "Submit";
    }

    await loadUsers();
  } catch (error) {
    console.error("Error submitting form:", error);
    alert(editingId ? "Error updating user!" : "Error creating user!");
  }
}
