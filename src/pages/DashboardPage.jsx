import { Link } from 'react-router-dom';
import { useTasks } from '../context/TaskContext.jsx';
import { CATEGORIES, STATUSES } from '../data/tasks.js';
import { formatDueDate } from '../utils/formatters.js';

function DashboardPage() {
  const { tasks } = useTasks();

  const total = tasks.length;
  const raised = tasks.filter((t) => t.status === 'Raised').length;
  const pending = tasks.filter((t) => t.status === 'Pending').length;
  const closed = tasks.filter((t) => t.status === 'Closed').length;
  const highPriorityOpen = tasks.filter(
    (t) => t.priority === 'High' && t.status !== 'Closed'
  ).length;
  const completionPct = total > 0 ? Math.round((closed / total) * 100) : 0;

  const upcomingTasks = [...tasks]
    .filter((t) => t.status !== 'Closed')
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5);

  const categoryCounts = CATEGORIES.map((cat) => ({
    name: cat,
    count: tasks.filter((t) => t.category === cat).length,
  })).filter((item) => item.count > 0);

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="page-subtitle">
            Snapshot of your active workload, priorities, and upcoming deadlines.
          </p>
        </div>
        <Link to="/tasks/add" className="btn btn-primary">
          + New Task
        </Link>
      </div>

      <section className="kpi-grid" aria-label="Task metrics">
        <div className="kpi-card">
          <span className="kpi-label">Total Tasks</span>
          <strong className="kpi-value">{total}</strong>
          <span className="kpi-note">{completionPct}% completed overall</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Raised</span>
          <strong className="kpi-value">{raised}</strong>
          <span className="kpi-note">Newly logged items</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Pending</span>
          <strong className="kpi-value">{pending}</strong>
          <span className="kpi-note">{highPriorityOpen} high-priority open</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Closed</span>
          <strong className="kpi-value">{closed}</strong>
          <span className="kpi-note">Completed &amp; archived</span>
        </div>
      </section>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-header">
            <h2>Upcoming Deadlines</h2>
            <Link to="/tasks" className="text-link">
              View all tasks &rarr;
            </Link>
          </div>

          {upcomingTasks.length === 0 ? (
            <p className="muted-copy">No open tasks remaining. Great work!</p>
          ) : (
            <ul className="upcoming-list">
              {upcomingTasks.map((task) => (
                <li key={task.id} className="upcoming-item">
                  <div>
                    <Link to={`/tasks/${task.id}`} className="upcoming-title">
                      {task.header}
                    </Link>
                    <p className="upcoming-meta">
                      {task.id} &middot; {task.category} &middot; Due{' '}
                      {formatDueDate(task.dueDate)}
                    </p>
                  </div>
                  <div className="badge-row">
                    <span className={`badge priority-${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                    <span className={`badge status-${task.status.toLowerCase()}`}>
                      {task.status}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="panel">
          <div className="panel-header">
            <h2>Workload Breakdown</h2>
          </div>

          <div className="progress-block">
            <div className="progress-label-row">
              <span>Completion Progress</span>
              <strong>{completionPct}%</strong>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${completionPct}%` }}
              />
            </div>
          </div>

          <div className="breakdown-group">
            <h3>By Status</h3>
            {STATUSES.map((status) => {
              const count = tasks.filter((t) => t.status === status).length;
              return (
                <div key={status} className="breakdown-row">
                  <span className={`badge status-${status.toLowerCase()}`}>
                    {status}
                  </span>
                  <strong>{count}</strong>
                </div>
              );
            })}
          </div>

          <div className="breakdown-group">
            <h3>By Category</h3>
            {categoryCounts.map((item) => (
              <div key={item.name} className="breakdown-row">
                <span className="breakdown-name">{item.name}</span>
                <strong>{item.count}</strong>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default DashboardPage;
