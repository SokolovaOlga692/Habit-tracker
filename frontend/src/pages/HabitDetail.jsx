import { useParams } from 'react-router-dom';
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
      <h2 className="text-2xl font-bold mb-2">Детали привычки #{id}</h2>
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