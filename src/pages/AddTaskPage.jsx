import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTasks } from '../context/TaskContext.jsx';
import { CATEGORIES, PRIORITIES, STATUSES } from '../data/tasks.js';
import { formatDateTime, getTodayInputValue } from '../utils/formatters.js';

function AddTaskPage() {
  const { addTask } = useTasks();
  const navigate = useNavigate();

  const [raisedPreview] = useState(() => new Date().toISOString());
  const [formData, setFormData] = useState({
    header: '',
    description: '',
    priority: 'Medium',
    category: 'Academic',
    dueDate: getTodayInputValue(),
    status: 'Raised',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!formData.header.trim()) {
      nextErrors.header = 'Task header is required.';
    }
    if (!formData.description.trim()) {
      nextErrors.description = 'Task description is required.';
    }
    if (!formData.dueDate) {
      nextErrors.dueDate = 'Please select a due date.';
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const created = addTask(formData);
    navigate(`/tasks/${created.id}`);
  };

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1>Add Task</h1>
          <p className="page-subtitle">
            Raised date and time are automatically captured when you save.
          </p>
        </div>
        <Link to="/tasks" className="btn btn-secondary">
          Back to Tasks
        </Link>
      </div>

      <form className="panel form-panel" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-field form-full">
            <label htmlFor="task-header">Task Header *</label>
            <input
              id="task-header"
              name="header"
              type="text"
              placeholder="e.g., Prepare sprint demo notes"
              value={formData.header}
              onChange={handleChange}
            />
            {errors.header && <span className="error-text">{errors.header}</span>}
          </div>

          <div className="form-field form-full">
            <label htmlFor="task-description">Task Description *</label>
            <textarea
              id="task-description"
              name="description"
              rows="4"
              placeholder="Add clear details about what needs to be completed..."
              value={formData.description}
              onChange={handleChange}
            />
            {errors.description && (
              <span className="error-text">{errors.description}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="task-priority">Priority</label>
            <select
              id="task-priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              {PRIORITIES.map((priority) => (
                <option key={priority} value={priority}>{priority}</option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="task-category">Category</label>
            <select
              id="task-category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="task-due-date">Due Date *</label>
            <input
              id="task-due-date"
              name="dueDate"
              type="date"
              value={formData.dueDate}
              onChange={handleChange}
            />
            {errors.dueDate && (
              <span className="error-text">{errors.dueDate}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="task-status">Status</label>
            <select
              id="task-status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              {STATUSES.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>

          <div className="form-field form-full">
            <label htmlFor="task-raised">Raised Date &amp; Time (Auto-picked)</label>
            <input
              id="task-raised"
              type="text"
              value={formatDateTime(raisedPreview)}
              disabled
            />
          </div>
        </div>

        <div className="form-actions">
          <Link to="/tasks" className="btn btn-secondary">
            Cancel
          </Link>
          <button type="submit" className="btn btn-primary">
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddTaskPage;
