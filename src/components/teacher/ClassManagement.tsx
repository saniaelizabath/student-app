import { useState } from 'react';
import { Plus, Edit2, Calendar as CalendarIcon } from 'lucide-react';

export function ClassManagement() {
  const [showAddClass, setShowAddClass] = useState(false);
  const [classes, setClasses] = useState([
    {
      id: 1,
      date: '2026-01-29',
      time: '10:00 AM',
      subject: 'Mathematics',
      topic: 'Quadratic Equations',
      platform: 'Zoom',
      link: 'https://zoom.us/j/1234567890',
    },
    {
      id: 2,
      date: '2026-01-30',
      time: '09:00 AM',
      subject: 'Mathematics',
      topic: 'Algebra Basics',
      platform: 'Google Meet',
      link: 'https://meet.google.com/abc-defg-hij',
    },
  ]);

  const [newClass, setNewClass] = useState({
    date: '',
    time: '',
    subject: 'Mathematics',
    topic: '',
    platform: 'Zoom',
    link: '',
  });

  const addClass = () => {
    if (newClass.date && newClass.time && newClass.topic && newClass.link) {
      const classItem = {
        id: Date.now(),
        ...newClass,
      };
      setClasses([...classes, classItem]);
      setNewClass({ date: '', time: '', subject: 'Mathematics', topic: '', platform: 'Zoom', link: '' });
      setShowAddClass(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <CalendarIcon className="w-6 h-6 text-green-600" />
          <h2 className="text-2xl text-gray-900">Class Management</h2>
        </div>
        <button
          onClick={() => setShowAddClass(!showAddClass)}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Class
        </button>
      </div>

      {/* Add Class Form */}
      {showAddClass && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-xl mb-4 text-gray-900">Schedule New Class</h3>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm mb-2 text-gray-700">Date</label>
              <input
                type="date"
                value={newClass.date}
                onChange={(e) => setNewClass({ ...newClass, date: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700">Time</label>
              <input
                type="time"
                value={newClass.time}
                onChange={(e) => setNewClass({ ...newClass, time: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700">Subject</label>
              <input
                type="text"
                value={newClass.subject}
                onChange={(e) => setNewClass({ ...newClass, subject: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700">Topic</label>
              <input
                type="text"
                value={newClass.topic}
                onChange={(e) => setNewClass({ ...newClass, topic: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter class topic"
              />
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700">Platform</label>
              <select
                value={newClass.platform}
                onChange={(e) => setNewClass({ ...newClass, platform: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="Zoom">Zoom</option>
                <option value="Google Meet">Google Meet</option>
                <option value="Microsoft Teams">Microsoft Teams</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700">Meeting Link</label>
              <input
                type="url"
                value={newClass.link}
                onChange={(e) => setNewClass({ ...newClass, link: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="https://..."
              />
            </div>
          </div>
          <button
            onClick={addClass}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Schedule Class
          </button>
        </div>
      )}

      {/* Classes List */}
      <div className="space-y-4">
        {classes.map((classItem) => (
          <div key={classItem.id} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-2">
                  <h3 className="text-xl text-gray-900">{classItem.topic}</h3>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                    {classItem.platform}
                  </span>
                </div>
                <p className="text-gray-600 mb-2">{classItem.subject}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>📅 {classItem.date}</span>
                  <span>🕐 {classItem.time}</span>
                </div>
                <div className="mt-3">
                  <a
                    href={classItem.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-600 hover:text-green-700 text-sm"
                  >
                    {classItem.link}
                  </a>
                </div>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Edit2 className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Calendar View */}
      <div className="bg-white rounded-lg shadow-md p-6 mt-8">
        <h3 className="text-xl mb-4 text-gray-900">January 2026</h3>
        <div className="grid grid-cols-7 gap-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="text-center text-sm text-gray-600 p-2">
              {day}
            </div>
          ))}
          {Array.from({ length: 35 }, (_, i) => {
            const day = i - 2;
            const isCurrentMonth = day >= 1 && day <= 31;
            const isToday = day === 29;
            const hasClass = [29, 30].includes(day);
            
            return (
              <div
                key={i}
                className={`text-center p-2 rounded-lg ${
                  !isCurrentMonth ? 'text-gray-300' :
                  isToday ? 'bg-green-600 text-white' :
                  hasClass ? 'bg-green-100 text-green-700' :
                  'text-gray-700'
                }`}
              >
                {isCurrentMonth ? day : ''}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
