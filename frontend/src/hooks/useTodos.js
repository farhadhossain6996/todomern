import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  createTodoApi,
  deleteTodoApi,
  getTodosByUser,
  updateTodoApi,
} from "../api/todoApi";

const fallbackTodos = [
  {
    id: 1,
    title: "Match Todo width with Navbar container",
    description: "Align left and right edges cleanly with the top navigation bar.",
    priority: "High",
    status: "Active",
  },
  {
    id: 2,
    title: "Polish task cards & filter workflow",
    description: "Add priority tags, quick search, and completion progress tracking.",
    priority: "Medium",
    status: "Active",
  },
  {
    id: 3,
    title: "Test mobile & desktop spacing",
    description: "Verify clean alignment across screen sizes without horizontal overflow.",
    priority: "Low",
    status: "Completed",
  },
];

const getStoredUser = () => {
  try {
    const raw = localStorage.getItem("user");
    if (!raw) return { id: null, email: null };
    const parsed = JSON.parse(raw);
    const source = parsed?.others || parsed?.user || parsed;
    return {
      id: source?._id || source?.id || null,
      email: source?.email || null,
    };
  } catch {
    return { id: null, email: null };
  }
};

const normalizeTodo = (item) => ({
  ...item,
  id: item._id || item.id,
  title: item.title || "Untitled Task",
  description: item.body || item.description || "No extra notes added.",
  priority: item.priority || "Medium",
  status:
    item.status === "Completed" || item.completed === true
      ? "Completed"
      : "Active",
});

const buildAuthPayload = (user) => ({
  ...(user?.id ? { userId: user.id } : {}),
  ...(user?.email ? { email: user.email } : {}),
});

export const useTodos = () => {
  const [session, setSession] = useState(() => getStoredUser());
  const { id: userId, email: userEmail } = session;

  const [todos, setTodos] = useState(() => (userId ? [] : fallbackTodos));
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const syncSession = () => {
      const nextSession = getStoredUser();
      setSession((prev) =>
        prev.id === nextSession.id && prev.email === nextSession.email
          ? prev
          : nextSession
      );
    };

    window.addEventListener("storage", syncSession);
    window.addEventListener("auth-change", syncSession);
    return () => {
      window.removeEventListener("storage", syncSession);
      window.removeEventListener("auth-change", syncSession);
    };
  }, []);

  const fetchTodos = useCallback(async () => {
    const currentUser = getStoredUser();

    if (!currentUser.id) {
      setTodos(fallbackTodos);
      return;
    }

    try {
      setLoading(true);
      const data = await getTodosByUser(currentUser.id);
      const rawList = Array.isArray(data)
        ? data
        : data?.list || data?.todos || data?.tasks || [];

      setTodos(Array.isArray(rawList) ? rawList.map(normalizeTodo) : []);
    } catch (error) {
      console.error("Fetch todos error:", error.response?.data || error.message);
      setTodos([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!userId) {
      setTodos(fallbackTodos);
      return;
    }
    fetchTodos();
  }, [userId, userEmail, fetchTodos]);

  const requireSession = () => {
    const currentUser = getStoredUser();
    setSession((prev) =>
      prev.id === currentUser.id && prev.email === currentUser.email
        ? prev
        : currentUser
    );

    if (!currentUser.id && !currentUser.email) {
      toast.warn("Please sign in first to save changes to MongoDB.");
      return null;
    }
    return currentUser;
  };

  const createTodo = async ({ title, description, priority }) => {
    const currentUser = requireSession();
    if (!currentUser) return false;

    const cleanDesc = description || "No extra notes added.";
    const payload = {
      title,
      body: cleanDesc,
      description: cleanDesc,
      priority: priority || "Medium",
      status: "Active",
      ...buildAuthPayload(currentUser),
    };

    try {
      setSubmitting(true);
      const data = await createTodoApi(payload);
      const created = normalizeTodo(
        data?.list || data?.todo || data?.task || data || { id: Date.now(), ...payload }
      );
      setTodos((prev) => [created, ...prev]);
      toast.success("New task added to your list!");
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not create task.");
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const updateTodo = async (id, { title, description, priority, status }) => {
    const currentUser = requireSession();
    if (!currentUser) return false;

    const existing = todos.find((item) => item.id === id);
    const nextStatus = status || existing?.status || "Active";
    const nextPriority = priority || existing?.priority || "Medium";
    const cleanDesc = description || "No extra notes added.";

    const payload = {
      title,
      body: cleanDesc,
      description: cleanDesc,
      priority: nextPriority,
      status: nextStatus,
      ...buildAuthPayload(currentUser),
    };

    try {
      setSubmitting(true);
      const data = await updateTodoApi(id, payload);
      const updated = normalizeTodo(
        data?.list ||
          data?.todo ||
          data?.task ||
          data || { ...existing, ...payload, id }
      );
      setTodos((prev) => prev.map((item) => (item.id === id ? updated : item)));
      toast.success("Task updated successfully!");
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not update task.");
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const toggleTodoStatus = async (id) => {
    const currentUser = requireSession();
    if (!currentUser) return;

    const target = todos.find((item) => item.id === id);
    if (!target) return;

    const nextStatus = target.status === "Completed" ? "Active" : "Completed";
    setTodos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
    );

    try {
      await updateTodoApi(id, {
        status: nextStatus,
        completed: nextStatus === "Completed",
        ...buildAuthPayload(currentUser),
      });
      if (nextStatus === "Completed") {
        toast.success(`Completed "${target.title}"!`);
      } else {
        toast.info(`Marked "${target.title}" as Active.`);
      }
    } catch (error) {
      setTodos((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, status: target.status } : item
        )
      );
      toast.error(error.response?.data?.message || "Failed to update status.");
    }
  };

  const deleteTodo = async (id) => {
    const currentUser = requireSession();
    if (!currentUser) return false;

    const target = todos.find((item) => item.id === id);

    try {
      await deleteTodoApi(id, buildAuthPayload(currentUser));
      setTodos((prev) => prev.filter((item) => item.id !== id));
      toast.success(target ? `"${target.title}" removed.` : "Task removed.");
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not delete task.");
      return false;
    }
  };

  const clearCompletedTodos = async () => {
    const currentUser = requireSession();
    if (!currentUser) return;

    const completed = todos.filter((item) => item.status === "Completed");

    try {
      if (completed.length > 0) {
        await Promise.all(
          completed.map((item) =>
            deleteTodoApi(item.id, buildAuthPayload(currentUser))
          )
        );
      }
      setTodos((prev) => prev.filter((item) => item.status !== "Completed"));
      toast.success("Completed tasks cleared.");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Could not clear completed tasks."
      );
    }
  };

  return {
    todos,
    loading,
    submitting,
    isAuthenticated: Boolean(userId || userEmail),
    fetchTodos,
    createTodo,
    updateTodo,
    toggleTodoStatus,
    deleteTodo,
    clearCompletedTodos,
  };
};

export default useTodos;