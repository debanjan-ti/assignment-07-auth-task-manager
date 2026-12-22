import { Link } from 'react-router-dom';
import { formatDueDate } from '../utils/formatters.js';

function TaskCard({ task, onStatusChange, onDelete }) {
  const isClosed = task.status === 'Closed';

  return (
    <article className={isClosed ? 'task-card closed' : 'task-card'}>
      <div className="task-card-top">
        <span className="task-id">{task.id}</span>
        <div className="badge-row">
          <span className={`badge priority-${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>
          <span className={`badge status-${task.status.toLowerCase()}`}>
            {task.status}
          </span>
        </div>
      </div>

      <h3 className="task-title">
        <Link to={`/tasks/${task.id}`}>{task.header}</Link>
      </h3>
      <p className="task-desc">{task.description}</p>

      <div className="task-meta">
        <span className="category-chip">{task.category}</span>
        <span className="due-text">Due {formatDueDate(task.dueDate)}</span>
      </div>

      <div className="task-card-actions">
        <Link to={`/tasks/${task.id}`} className="btn btn-sm btn-secondary">
          Details
        </Link>
        {isClosed ? (
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={() => onStatusChange(task.id, 'Pending')}
          >
            Reopen
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-sm btn-primary-soft"
            onClick={() => onStatusChange(task.id, 'Closed')}
          >
            Complete
          </button>
        )}
        <button
          type="button"
          className="btn btn-sm btn-danger-ghost"
          aria-label={`Delete ${task.header}`}
          onClick={() => {
            if (window.confirm(`Delete "${task.header}" (${task.id})?`)) {
              onDelete(task.id);
            }
          }}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskCard;
