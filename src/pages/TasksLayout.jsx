import { NavLink, Outlet } from 'react-router-dom';

function TasksLayout() {
  return (
    <div className="nested-tasks-shell">
      <div className="subnav" role="navigation" aria-label="Task views">
        <NavLink
          to="/tasks"
          end
          className={({ isActive }) => (isActive ? 'subnav-link active' : 'subnav-link')}
        >
          Overview List
        </NavLink>
        <NavLink
          to="/tasks/add"
          className={({ isActive }) => (isActive ? 'subnav-link active' : 'subnav-link')}
        >
          + Add Task
        </NavLink>
        <NavLink
          to="/tasks/completed"
          className={({ isActive }) => (isActive ? 'subnav-link active' : 'subnav-link')}
        >
          Completed
        </NavLink>
      </div>
      <Outlet />
    </div>
  );
}

export default TasksLayout;
