import { useState } from "react";

import useTasks from "../hooks/useTasks";

import Sidebar from "../components/dashboard/Sidebar";
import Header from "../components/dashboard/Header";
import TaskSummary from "../components/dashboard/TaskSummary";

import TaskFilters from "../components/tasks/TaskFilters";
import TaskForm from "../components/tasks/TaskForm";
import TaskList from "../components/tasks/TaskList";
import Pagination from "../components/tasks/Pagination";
import useToast from "../hooks/useToast";

const Dashboard = () => {
  const {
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
  } = useTasks();

  const [showForm, setShowForm] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const showToast = useToast();

  const handleAdd = () => {
    setSelectedTask(null);
    setShowForm(true);
  };

  const handleEdit = (task) => {
    setSelectedTask(task);
    setShowForm(true);
  };

  const handleSubmit = async (formData) => {
    try {
      if (selectedTask) {
        await editTask(selectedTask._id, formData);
        showToast("Task updated successfully.");
      } else {
        await addTask(formData);
        showToast("Task created successfully.");
      }

      setShowForm(false);
      setSelectedTask(null);
    } catch (err) {
      showToast(err.response?.data?.message || "Unable to save task.", "error");
      throw err;
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      await removeTask(id);
      showToast("Task deleted successfully.");
    } catch (err) {
      showToast(err.response?.data?.message || "Unable to delete task.", "error");
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Header />

        <section className="dashboard-content">
          <div className="page-heading">
            <div>
              <h1>My Tasks</h1>
              <p>Manage and track your daily activities.</p>
            </div>

            <button className="primary-button" onClick={handleAdd}>
              + Add New Task
            </button>
          </div>

          <TaskSummary summary={summary} />

          {showForm && (
            <div
              className="task-dialog-backdrop"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                  setShowForm(false);
                  setSelectedTask(null);
                }
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setShowForm(false);
                  setSelectedTask(null);
                }
              }}
              tabIndex={-1}
            >
              <section
                className="task-dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="task-dialog-title"
              >
                <button
                  className="task-dialog-close"
                  type="button"
                  aria-label="Close task form"
                  onClick={() => {
                    setShowForm(false);
                    setSelectedTask(null);
                  }}
                >
                  ×
                </button>
                <TaskForm
                  key={selectedTask?._id || "new-task"}
                  initialData={selectedTask}
                  onSubmit={handleSubmit}
                  onCancel={() => {
                    setShowForm(false);
                    setSelectedTask(null);
                  }}
                />
              </section>
            </div>
          )}

          <section className="tasks-section">
            <h2>All Tasks</h2>

            <TaskFilters
              filters={filters}
              changeFilter={changeFilter}
            />

            {loading ? (
              <p className="loading-text">Loading tasks...</p>
            ) : error ? (
              <p className="error-message">{error}</p>
            ) : (
              <>
                <TaskList
                  tasks={tasks}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />

                <Pagination
                  page={pagination.page}
                  totalPages={pagination.totalPages}
                  onPageChange={changePage}
                />
              </>
            )}
          </section>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
