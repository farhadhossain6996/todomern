import api from "./axios";

const ROUTES = {
  getByUser: (userId) => `/api/v2/getTask/${userId}`,
  create: "/api/v2/addTask",
  update: (id) => `/api/v2/updateTask/${id}`,
  remove: (id) => `/api/v2/deleteTask/${id}`,
};

export const getTodosByUser = async (userId) => {
  const res = await api.get(ROUTES.getByUser(userId));
  return res.data;
};

export const createTodoApi = async (payload) => {
  const res = await api.post(ROUTES.create, payload);
  return res.data;
};

export const updateTodoApi = async (id, payload) => {
  const res = await api.put(ROUTES.update(id), payload);
  return res.data;
};

export const deleteTodoApi = async (id, authInfo) => {
  const res = await api.delete(ROUTES.remove(id), {
    data: authInfo || undefined,
  });
  return res.data;
};