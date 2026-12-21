import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import HabitForm from './pages/HabitForm';
import HabitDetail from './pages/HabitDetail';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-800">
        <nav className="bg-blue-600 text-white p-4 shadow-md mb-6 flex justify-between items-center">
          <h1 className="text-xl font-bold">Трекер привычек</h1>
          <div className="space-x-4">
            <Link to="/login" className="underline">Войти</Link>
            <Link to="/register" className="underline">Регистрация</Link>
          </div>
        </nav>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add" element={<HabitForm />} />
            <Route path="/habit/:id" element={<HabitDetail />} />
            <Route path="/habit/:id/edit" element={<HabitForm />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;