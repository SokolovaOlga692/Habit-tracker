import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function HabitForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8001/api/habits', { title, description });
      navigate('/');
    } catch (error) {
      alert('Ошибка при сохранении');
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Новая привычка</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Название</label>
          <input type="text" required value={title} onChange={e => setTitle(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Описание</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
        </div>
        <button type="submit" className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Сохранить</button>
      </form>
    </div>
  );
}