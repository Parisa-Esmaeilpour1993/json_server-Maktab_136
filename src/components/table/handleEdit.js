export function handleEdit(e, user) {
  e.preventDefault();

  const form = document.querySelector("form");
  const nameInput = form.querySelector('input[name="name"]');
  const ageInput = form.querySelector('input[name="age"]');

  form.dataset.editingId = String(user.id);
  nameInput.value = user.name ?? "";
  ageInput.value = user.age ?? "";

  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) {
    submitButton.innerText = "Update";
  }
}
