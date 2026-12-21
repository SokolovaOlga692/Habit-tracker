import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:8001/api/habits')
      .then(res => { setHabits(res.data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, []);

  if (loading) return <div className="text-center mt-10">Загрузка...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">Мои привычки</h2>
        <Link to="/add" className="bg-green-500 text-white px-4 py-2 rounded shadow hover:bg-green-600 transition">
          + Добавить
        </Link>
      </div>
      <div className="grid gap-4">
        {habits.map(habit => (
          <div key={habit.id} className="bg-white p-4 rounded-lg shadow border border-gray-200 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-lg">{habit.title}</h3>
              <p className="text-gray-500 text-sm">{habit.description}</p>
              <p className="text-sm mt-2 text-orange-500 font-semibold"> Серия: {habit.streak} дней</p>
            </div>
            <Link to={`/habit/${habit.id}`} className="text-blue-500 hover:underline text-sm">
              Подробнее
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}