import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTasks } from '../context/TaskContext.jsx';
import { CATEGORIES, PRIORITIES, STATUSES } from '../data/tasks.js';
import TaskCard from '../components/TaskCard.jsx';

function TasksPage() {
  const { tasks, updateTask, deleteTask } = useTasks();
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const query = search.trim().toLowerCase();
  const filteredTasks = tasks.filter((task) => {
    if (priorityFilter !== 'All' && task.priority !== priorityFilter) return false;
    if (categoryFilter !== 'All' && task.category !== categoryFilter) return false;
    if (statusFilter !== 'All' && task.status !== statusFilter) return false;
    if (!query) return true;
    return (
      task.header.toLowerCase().includes(query) ||
      task.description.toLowerCase().includes(query) ||
      task.id.toLowerCase().includes(query) ||
      task.category.toLowerCase().includes(query)
    );
  });

  const hasFilters =
    search !== '' ||
    priorityFilter !== 'All' ||
    categoryFilter !== 'All' ||
    statusFilter !== 'All';

  const handleReset = () => {
    setSearch('');
    setPriorityFilter('All');
    setCategoryFilter('All');
    setStatusFilter('All');
  };

  const handleStatusChange = (id, status) => {
    updateTask(id, { status });
  };

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1>All Tasks</h1>
          <p className="page-subtitle">
            Browse, search, filter, update status, or inspect task details.
          </p>
        </div>
        <Link to="/tasks/add" className="btn btn-primary">
          + Add Task
        </Link>
      </div>

      <section className="filter-panel" aria-label="Task filters">
        <input
          type="search"
          placeholder="Search by task ID, header, or description..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select
          aria-label="Filter by priority"
          value={priorityFilter}
          onChange={(event) => setPriorityFilter(event.target.value)}
        >
          <option value="All">All Priorities</option>
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        <select
          aria-label="Filter by category"
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        {hasFilters && (
          <button type="button" className="btn btn-secondary" onClick={handleReset}>
            Reset
          </button>
        )}
      </section>

      <p className="results-summary">
        Showing <strong>{filteredTasks.length}</strong> of{' '}
        <strong>{tasks.length}</strong> tasks
      </p>

      {filteredTasks.length === 0 ? (
        <div className="empty-state">
          <h2>No tasks match these filters</h2>
          <p>Try clearing your search or adding a new task.</p>
          {hasFilters ? (
            <button type="button" className="btn btn-secondary" onClick={handleReset}>
              Clear Filters
            </button>
          ) : (
            <Link to="/tasks/add" className="btn btn-primary">
              Add First Task
            </Link>
          )}
        </div>
      ) : (
        <div className="task-grid">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onStatusChange={handleStatusChange}
              onDelete={deleteTask}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default TasksPage;
