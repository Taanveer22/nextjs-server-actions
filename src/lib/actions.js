"use server";

export const createTaskAction = async (formData) => {
  const title = formData.get("title");
  const description = formData.get("description");
  const priority = formData.get("priority");
  const status = formData.get("status");
  console.log("1st data", title, description, priority, status);

  console.log("2nd data", formData);
};
