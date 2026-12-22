import { Link } from 'react-router-dom';
import { useTasks } from '../context/TaskContext.jsx';
import TaskCard from '../components/TaskCard.jsx';

function CompletedTasksPage() {
  const { tasks, updateTask, deleteTask } = useTasks();
  const completedTasks = tasks.filter((t) => t.status === 'Closed');

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1>Completed Tasks</h1>
          <p className="page-subtitle">
            All tasks marked as <strong>Closed</strong> ({completedTasks.length}).
          </p>
        </div>
        <Link to="/tasks" className="btn btn-secondary">
          Back to All Tasks
        </Link>
      </div>

      {completedTasks.length === 0 ? (
        <div className="empty-state">
          <h2>No completed tasks yet</h2>
          <p>Mark a task as Closed to archive it here.</p>
          <Link to="/tasks" className="btn btn-primary">
            Browse Open Tasks
          </Link>
        </div>
      ) : (
        <div className="task-grid">
          {completedTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onStatusChange={(id, status) => updateTask(id, { status })}
              onDelete={deleteTask}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default CompletedTasksPage;
