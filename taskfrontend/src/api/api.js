const BASE_URL = "http://localhost:3000/tasks";

// GET
export const getTasks = async () => {
  const res = await fetch(BASE_URL);
  return res.json();
};

// POST
export const createTask = async (title) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title }),
  });
  return res.json();
};

// PATCH
export const updateTask = async (id, updatedData) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedData),
  });
  return res.json();
};

// DELETE
export const deleteTask = async (id) => {
  await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
};