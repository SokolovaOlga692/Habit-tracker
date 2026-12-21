import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';

export default function HabitDetail() {
  const { id } = useParams();
  const [completed, setCompleted] = useState(false);

  const markCompleted = () => {
    setCompleted(true);
    alert('Привычка отмечена!');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto">
      <div className="flex justify-between items-start mb-2">
        <h2 className="text-2xl font-bold">Детали привычки #{id}</h2>
        <Link to={`/habit/${id}/edit`} className="text-blue-600 underline">Редактировать</Link>
      </div>
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Календарь выполнения</h3>
        <div className="grid grid-cols-7 gap-2 max-w-sm">
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} className={`h-8 flex items-center justify-center rounded text-sm ${i % 3 === 0 ? 'bg-green-500 text-white' : 'bg-gray-100'}`}>
              {i + 1}
            </div>
          ))}
        </div>
      </div>
      <button onClick={markCompleted} disabled={completed}
        className={`w-full p-3 rounded text-white font-bold ${completed ? 'bg-gray-400' : 'bg-green-500 hover:bg-green-600'}`}>
        {completed ? 'Выполнено на сегодня' : 'Отметить выполнение на сегодня'}
      </button>
    </div>
  );
}