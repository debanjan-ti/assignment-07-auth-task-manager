import { useLocation, useNavigate } from 'react-router-dom';
import { useTasks } from '../context/TaskContext.jsx';

function AccessGatePage() {
  const { hasAccess, setHasAccess } = useTasks();
  const navigate = useNavigate();
  const location = useLocation();
  const targetPath = location.state?.from || '/tasks/add';

  const handleUnlock = () => {
    setHasAccess(true);
    navigate(targetPath, { replace: true });
  };

  return (
    <div className="empty-state gate-card">
      <h1>Protected Route Locked</h1>
      <p>
        {hasAccess
          ? 'Demo access is currently unlocked.'
          : `Access to "${targetPath}" is currently locked to demonstrate React Router route protection.`}
      </p>
      <p className="muted-copy">
        In Assignment 7, this basic gate is replaced with a full Login / Logout
        authentication flow and simulated JWT session.
      </p>
      <button type="button" className="btn btn-primary" onClick={handleUnlock}>
        {hasAccess ? `Continue to ${targetPath}` : 'Unlock Demo Access'}
      </button>
    </div>
  );
}

export default AccessGatePage;
