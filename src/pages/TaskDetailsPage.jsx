import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTasks } from '../context/TaskContext.jsx';
import { CATEGORIES, PRIORITIES, STATUSES } from '../data/tasks.js';
import { formatDateTime, formatDueDate } from '../utils/formatters.js';

function TaskDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTaskById, updateTask, deleteTask } = useTasks();

  const task = getTaskById(id);
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setIsEditing(false);
    setDraft(null);
    setError('');
  }, [id]);

  if (!task) {
    return (
      <div className="empty-state">
        <h1>Task Not Found</h1>
        <p>No task exists with ID <strong>{id}</strong>.</p>
        <Link to="/tasks" className="btn btn-primary">
          Back to All Tasks
        </Link>
      </div>
    );
  }

  const startEditing = () => {
    setDraft({
      header: task.header,
      description: task.description,
      priority: task.priority,
      category: task.category,
      dueDate: task.dueDate,
      status: task.status,
    });
    setError('');
    setIsEditing(true);
  };

  const handleSave = (event) => {
    event.preventDefault();
    if (!draft.header.trim() || !draft.description.trim() || !draft.dueDate) {
      setError('Header, description, and due date are required.');
      return;
    }
    updateTask(task.id, {
      ...draft,
      header: draft.header.trim(),
      description: draft.description.trim(),
    });
    setIsEditing(false);
    setDraft(null);
  };

  const handleDelete = () => {
    if (!window.confirm(`Delete "${task.header}" (${task.id})?`)) return;
    deleteTask(task.id);
    navigate('/tasks');
  };

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <p className="breadcrumb">
            <Link to="/tasks">Tasks</Link> / <span>{task.id}</span>
          </p>
          <h1>{task.header}</h1>
        </div>

        <div className="header-actions">
          {!isEditing && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={startEditing}
            >
              Edit Task
            </button>
          )}
          <button
            type="button"
            className="btn btn-danger-ghost"
            onClick={handleDelete}
          >
            Delete
          </button>
        </div>
      </div>

      {isEditing && draft ? (
        <form className="panel form-panel" onSubmit={handleSave}>
          {error && <p className="alert-error" role="alert">{error}</p>}
          <div className="form-grid">
            <div className="form-field form-full">
              <label htmlFor="edit-header">Task Header</label>
              <input
                id="edit-header"
                type="text"
                value={draft.header}
                onChange={(e) => setDraft({ ...draft, header: e.target.value })}
              />
            </div>
            <div className="form-field form-full">
              <label htmlFor="edit-desc">Description</label>
              <textarea
                id="edit-desc"
                rows="4"
                value={draft.description}
                onChange={(e) =>
                  setDraft({ ...draft, description: e.target.value })
                }
              />
            </div>
            <div className="form-field">
              <label htmlFor="edit-priority">Priority</label>
              <select
                id="edit-priority"
                value={draft.priority}
                onChange={(e) =>
                  setDraft({ ...draft, priority: e.target.value })
                }
              >
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="edit-category">Category</label>
              <select
                id="edit-category"
                value={draft.category}
                onChange={(e) =>
                  setDraft({ ...draft, category: e.target.value })
                }
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="edit-due">Due Date</label>
              <input
                id="edit-due"
                type="date"
                value={draft.dueDate}
                onChange={(e) =>
                  setDraft({ ...draft, dueDate: e.target.value })
                }
              />
            </div>
            <div className="form-field">
              <label htmlFor="edit-status">Status</label>
              <select
                id="edit-status"
                value={draft.status}
                onChange={(e) => setDraft({ ...draft, status: e.target.value })}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setIsEditing(false);
                setDraft(null);
                setError('');
              }}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Changes
            </button>
          </div>
        </form>
      ) : (
        <div className="details-grid">
          <section className="panel">
            <h2>Description</h2>
            <p className="detail-description">{task.description}</p>

            <div className="status-switcher">
              <span className="switch-label">Update Status:</span>
              <div className="status-btn-row">
                {STATUSES.map((status) => (
                  <button
                    key={status}
                    type="button"
                    aria-pressed={task.status === status}
                    className={
                      task.status === status
                        ? 'btn btn-sm btn-primary'
                        : 'btn btn-sm btn-secondary'
                    }
                    onClick={() => updateTask(task.id, { status })}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <aside className="panel">
            <h2>Task Metadata</h2>
            <dl className="meta-list">
              <div>
                <dt>Task ID</dt>
                <dd className="mono">{task.id}</dd>
              </div>
              <div>
                <dt>Priority</dt>
                <dd>
                  <span className={`badge priority-${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>
                </dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>{task.category}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>
                  <span className={`badge status-${task.status.toLowerCase()}`}>
                    {task.status}
                  </span>
                </dd>
              </div>
              <div>
                <dt>Raised Date &amp; Time</dt>
                <dd>{formatDateTime(task.raisedAt)}</dd>
              </div>
              <div>
                <dt>Due Date</dt>
                <dd>{formatDueDate(task.dueDate)}</dd>
              </div>
            </dl>
          </aside>
        </div>
      )}
    </div>
  );
}

export default TaskDetailsPage;
