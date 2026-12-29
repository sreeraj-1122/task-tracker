import { useCallback, useEffect, useState } from "react";

import {
    getTasks,
    getTaskSummary,
    createTask as createTaskApi,
    updateTask as updateTaskApi,
    deleteTask as deleteTaskApi,
} from "../api/taskApi";

const initialFilters = {
    search: "",
    status: "",
    priority: "",
    sort: "asc",
    page: 1,
    limit: 8,
};

const useTasks = () => {
    const [tasks, setTasks] = useState([]);
    const [summary, setSummary] = useState([]);
    const [filters, setFilters] = useState(initialFilters);

    const [pagination, setPagination] = useState({
        total: 0,
        totalPages: 1,
        page: 1,
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchTasks = useCallback(async () => {
        try {
            const response = await getTasks(filters);

            // Adjust these fields if your backend uses another response shape.
            const result = response.data ?? response;

            setError("");
            setTasks(result.tasks ?? []);

            setPagination({
                total: result.pagination?.totalTasks ?? result.total ?? 0,
                totalPages: result.pagination?.totalPages ?? result.totalPages ?? 1,
                page: result.pagination?.currentPage ?? result.page ?? filters.page,
            });
        } catch (err) {
            setError(err.response?.data?.message || "Unable to fetch tasks");
        } finally {
            setLoading(false);
        }
    }, [filters]);

    const fetchSummary = useCallback(async () => {
        try {
            const response = await getTaskSummary();
            const result = response.data ?? response;

            setSummary(result.summary ?? result);
        } catch (err) {
            console.error("Summary error:", err);
        }
    }, []);

    useEffect(() => {
        let cancelled = false;

        getTasks(filters)
            .then((response) => {
                if (cancelled) return;

                const result = response.data ?? response;
                setError("");
                setTasks(result.tasks ?? []);
                setPagination({
                    total: result.pagination?.totalTasks ?? result.total ?? 0,
                    totalPages: result.pagination?.totalPages ?? result.totalPages ?? 1,
                    page: result.pagination?.currentPage ?? result.page ?? filters.page,
                });
            })
            .catch((err) => {
                if (cancelled) return;
                setError(err.response?.data?.message || "Unable to fetch tasks");
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, [filters]);

    useEffect(() => {
        let cancelled = false;

        getTaskSummary()
            .then((response) => {
                if (cancelled) return;

                const result = response.data ?? response;
                setSummary(result.summary ?? result);
            })
            .catch((err) => {
                if (!cancelled) console.error("Summary error:", err);
            });

        return () => {
            cancelled = true;
        };
    }, []);

    const changeFilter = (name, value) => {
        setFilters((prev) => ({
            ...prev,
            [name]: value,
            page: 1,
        }));
    };

    const changePage = (page) => {
        setFilters((prev) => ({
            ...prev,
            page,
        }));
    };

    const addTask = async (taskData) => {
        await createTaskApi(taskData);
        await Promise.all([fetchTasks(), fetchSummary()]);
    };

    const editTask = async (id, taskData) => {
        await updateTaskApi(id, taskData);
        await Promise.all([fetchTasks(), fetchSummary()]);
    };

    const removeTask = async (id) => {
        await deleteTaskApi(id);
        await Promise.all([fetchTasks(), fetchSummary()]);
    };

    return {
        tasks,
        summary,
        filters,
        pagination,
        loading,
        error,
        changeFilter,
        changePage,
        addTask,
        editTask,
        removeTask,
    };
};

export default useTasks;
