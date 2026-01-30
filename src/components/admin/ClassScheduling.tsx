import { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';

interface ClassSchedule {
  id: number;
  date: string;
  time: string;
  subject: string;
  teacher: string;
  grade: string;
  platform: string;
  link: string;
}

export function ClassScheduling() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [schedules, setSchedules] = useState<ClassSchedule[]>([
    {
      id: 1,
      date: '2026-01-29',
      time: '10:00 AM',
      subject: 'Mathematics',
      teacher: 'Dr. Sarah Smith',
      grade: '10',
      platform: 'Zoom',
      link: 'https://zoom.us/j/1234567890',
    },
    {
      id: 2,
      date: '2026-01-30',
      time: '09:00 AM',
      subject: 'Physics',
      teacher: 'Prof. John Johnson',
      grade: '10',
      platform: 'Google Meet',
      link: 'https://meet.google.com/abc-defg-hij',
    },
  ]);

  const [newSchedule, setNewSchedule] = useState<Partial<ClassSchedule>>({
    date: '',
    time: '',
    subject: '',
    teacher: '',
    grade: '',
    platform: 'Zoom',
    link: '',
  });

  const addSchedule = () => {
    if (newSchedule.date && newSchedule.time && newSchedule.subject && newSchedule.teacher) {
      const schedule: ClassSchedule = {
        id: Date.now(),
        ...newSchedule as ClassSchedule,
      };
      setSchedules([...schedules, schedule]);
      setNewSchedule({ date: '', time: '', subject: '', teacher: '', grade: '', platform: 'Zoom', link: '' });
      setShowAddForm(false);
    }
  };

  const deleteSchedule = (id: number) => {
    if (confirm('Are you sure you want to delete this class schedule?')) {
      setSchedules(schedules.filter(s => s.id !== id));
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl text-gray-900">📅 Class Scheduling</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Class
        </button>
      </div>

      {/* Add Schedule Form */}
      {showAddForm && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-xl mb-4 text-gray-900">Schedule New Class</h3>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm mb-2 text-gray-700">Date</label>
              <input
                type="date"
                value={newSchedule.date}
                onChange={(e) => setNewSchedule({ ...newSchedule, date: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700">Time</label>
              <input
                type="time"
                value={newSchedule.time}
                onChange={(e) => setNewSchedule({ ...newSchedule, time: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700">Subject</label>
              <input
                type="text"
                value={newSchedule.subject}
                onChange={(e) => setNewSchedule({ ...newSchedule, subject: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Enter subject"
              />
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700">Teacher</label>
              <select
                value={newSchedule.teacher}
                onChange={(e) => setNewSchedule({ ...newSchedule, teacher: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">Select teacher</option>
                <option value="Dr. Sarah Smith">Dr. Sarah Smith</option>
                <option value="Prof. John Johnson">Prof. John Johnson</option>
                <option value="Dr. Emily Williams">Dr. Emily Williams</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700">Grade</label>
              <select
                value={newSchedule.grade}
                onChange={(e) => setNewSchedule({ ...newSchedule, grade: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">Select grade</option>
                {[6, 7, 8, 9, 10, 11, 12].map(grade => (
                  <option key={grade} value={grade}>Grade {grade}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700">Platform</label>
              <select
                value={newSchedule.platform}
                onChange={(e) => setNewSchedule({ ...newSchedule, platform: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="Zoom">Zoom</option>
                <option value="Google Meet">Google Meet</option>
                <option value="Microsoft Teams">Microsoft Teams</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm mb-2 text-gray-700">Meeting Link</label>
              <input
                type="url"
                value={newSchedule.link}
                onChange={(e) => setNewSchedule({ ...newSchedule, link: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="https://..."
              />
            </div>
          </div>
          <button
            onClick={addSchedule}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Add Schedule
          </button>
        </div>
      )}

      {/* Schedules List */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl mb-4 text-gray-900">All Scheduled Classes</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-700">Date</th>
                <th className="text-left py-3 px-4 text-gray-700">Time</th>
                <th className="text-left py-3 px-4 text-gray-700">Subject</th>
                <th className="text-left py-3 px-4 text-gray-700">Teacher</th>
                <th className="text-left py-3 px-4 text-gray-700">Grade</th>
                <th className="text-left py-3 px-4 text-gray-700">Platform</th>
                <th className="text-center py-3 px-4 text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {schedules.map((schedule) => (
                <tr key={schedule.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-900">{schedule.date}</td>
                  <td className="py-3 px-4 text-gray-700">{schedule.time}</td>
                  <td className="py-3 px-4 text-gray-900">{schedule.subject}</td>
                  <td className="py-3 px-4 text-gray-700">{schedule.teacher}</td>
                  <td className="py-3 px-4 text-gray-700">Grade {schedule.grade}</td>
                  <td className="py-3 px-4">
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                      {schedule.platform}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Edit Schedule"
                      >
                        <Edit2 className="w-4 h-4 text-gray-600" />
                      </button>
                      <button
                        onClick={() => deleteSchedule(schedule.id)}
                        className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                        title="Delete Schedule"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
