import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { TaskProvider } from './context/TaskContext.jsx';
import AppLayout from './components/AppLayout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import LoginPage from './pages/LoginPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import TasksLayout from './pages/TasksLayout.jsx';
import TasksPage from './pages/TasksPage.jsx';
import AddTaskPage from './pages/AddTaskPage.jsx';
import TaskDetailsPage from './pages/TaskDetailsPage.jsx';
import CompletedTasksPage from './pages/CompletedTasksPage.jsx';
import SessionPage from './pages/SessionPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function App() {
  return (
    <AuthProvider>
      <TaskProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/access" element={<Navigate to="/login" replace />} />

            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <AppLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<DashboardPage />} />

              <Route path="tasks" element={<TasksLayout />}>
                <Route index element={<TasksPage />} />
                <Route path="add" element={<AddTaskPage />} />
                <Route path="completed" element={<CompletedTasksPage />} />
                <Route path=":id" element={<TaskDetailsPage />} />
              </Route>

              <Route
                path="completed"
                element={<Navigate to="/tasks/completed" replace />}
              />
              <Route path="session" element={<SessionPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </TaskProvider>
    </AuthProvider>
  );
}

export default App;
