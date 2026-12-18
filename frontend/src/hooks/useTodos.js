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

export const useTodos = () => {
  const { id: userId, email: userEmail } = getStoredUser();

  const [todos, setTodos] = useState(() => (userId ? [] : fallbackTodos));
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const buildAuthPayload = () => ({
    ...(userId ? { id: userId, userId } : {}),
    ...(userEmail ? { email: userEmail } : {}),
  });

  const fetchTodos = useCallback(async () => {
    if (!userId) {
      setTodos(fallbackTodos);
      return;
    }

    try {
      setLoading(true);
      const data = await getTodosByUser(userId);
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
  }, [userId]);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const createTodo = async ({ title, description, priority }) => {
    const cleanDesc = description || "No extra notes added.";
    const payload = {
      title,
      body: cleanDesc,
      description: cleanDesc,
      priority: priority || "Medium",
      status: "Active",
      ...buildAuthPayload(),
    };

    try {
      setSubmitting(true);
      if (userId || userEmail) {
        const data = await createTodoApi(payload);
        const created = normalizeTodo(
          data?.list || data?.todo || data?.task || data || { id: Date.now(), ...payload }
        );
        setTodos((prev) => [created, ...prev]);
      } else {
        setTodos((prev) => [{ id: Date.now(), ...payload }, ...prev]);
      }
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
      ...buildAuthPayload(),
    };

    try {
      setSubmitting(true);
      if (userId || userEmail) {
        const data = await updateTodoApi(id, payload);
        const updated = normalizeTodo(
          data?.list ||
            data?.todo ||
            data?.task ||
            data || { ...existing, ...payload, id }
        );
        setTodos((prev) => prev.map((item) => (item.id === id ? updated : item)));
      } else {
        setTodos((prev) =>
          prev.map((item) => (item.id === id ? { ...item, ...payload } : item))
        );
      }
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
    const target = todos.find((item) => item.id === id);
    if (!target) return;

    const nextStatus = target.status === "Completed" ? "Active" : "Completed";
    setTodos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
    );

    try {
      if (userId || userEmail) {
        await updateTodoApi(id, {
          status: nextStatus,
          completed: nextStatus === "Completed",
          ...buildAuthPayload(),
        });
      }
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
    const target = todos.find((item) => item.id === id);

    try {
      if (userId || userEmail) {
        await deleteTodoApi(id, buildAuthPayload());
      }
      setTodos((prev) => prev.filter((item) => item.id !== id));
      toast.success(target ? `"${target.title}" removed.` : "Task removed.");
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not delete task.");
      return false;
    }
  };

  const clearCompletedTodos = async () => {
    const completed = todos.filter((item) => item.status === "Completed");

    try {
      if ((userId || userEmail) && completed.length > 0) {
        await Promise.all(
          completed.map((item) => deleteTodoApi(item.id, buildAuthPayload()))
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
    fetchTodos,
    createTodo,
    updateTodo,
    toggleTodoStatus,
    deleteTodo,
    clearCompletedTodos,
  };
};

export default useTodos;