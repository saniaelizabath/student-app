import { useState } from 'react';
import { Send, Megaphone } from 'lucide-react';

type AnnouncementType = 'Public' | 'Group' | 'Individual';

interface Announcement {
  id: number;
  title: string;
  message: string;
  type: AnnouncementType;
  target?: string;
  date: string;
}

export function Announcements() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([
    {
      id: 1,
      title: 'Winter Break Schedule',
      message: 'Classes will be suspended from Feb 1-7 for winter break.',
      type: 'Public',
      date: '2026-01-28',
    },
    {
      id: 2,
      title: 'Grade 10 Math Test',
      message: 'Mid-term mathematics test scheduled for Feb 10.',
      type: 'Group',
      target: 'Grade 10',
      date: '2026-01-27',
    },
  ]);

  const [newAnnouncement, setNewAnnouncement] = useState({
    title: '',
    message: '',
    type: 'Public' as AnnouncementType,
    target: '',
  });

  const sendAnnouncement = () => {
    if (newAnnouncement.title && newAnnouncement.message) {
      const announcement: Announcement = {
        id: Date.now(),
        ...newAnnouncement,
        date: new Date().toISOString().split('T')[0],
      };
      setAnnouncements([announcement, ...announcements]);
      setNewAnnouncement({ title: '', message: '', type: 'Public', target: '' });
      alert('Announcement sent successfully!');
    }
  };

  const getTypeColor = (type: AnnouncementType) => {
    switch (type) {
      case 'Public': return 'bg-blue-100 text-blue-700';
      case 'Group': return 'bg-green-100 text-green-700';
      case 'Individual': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Megaphone className="w-6 h-6 text-purple-600" />
        <h2 className="text-2xl text-gray-900">Announcements</h2>
      </div>

      {/* Create Announcement */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-xl mb-4 text-gray-900">Create New Announcement</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm mb-2 text-gray-700">Announcement Type</label>
            <div className="flex gap-4">
              {(['Public', 'Group', 'Individual'] as AnnouncementType[]).map((type) => (
                <label key={type} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="type"
                    value={type}
                    checked={newAnnouncement.type === type}
                    onChange={(e) => setNewAnnouncement({ ...newAnnouncement, type: e.target.value as AnnouncementType })}
                    className="w-4 h-4 text-purple-600"
                  />
                  <span className="text-gray-700">{type}</span>
                </label>
              ))}
            </div>
          </div>

          {(newAnnouncement.type === 'Group' || newAnnouncement.type === 'Individual') && (
            <div>
              <label className="block text-sm mb-2 text-gray-700">
                {newAnnouncement.type === 'Group' ? 'Select Group' : 'Select Individual'}
              </label>
              {newAnnouncement.type === 'Group' ? (
                <select
                  value={newAnnouncement.target}
                  onChange={(e) => setNewAnnouncement({ ...newAnnouncement, target: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select a group</option>
                  <option value="Grade 6">Grade 6</option>
                  <option value="Grade 7">Grade 7</option>
                  <option value="Grade 8">Grade 8</option>
                  <option value="Grade 9">Grade 9</option>
                  <option value="Grade 10">Grade 10</option>
                  <option value="Grade 11">Grade 11</option>
                  <option value="Grade 12">Grade 12</option>
                  <option value="All Teachers">All Teachers</option>
                </select>
              ) : (
                <select
                  value={newAnnouncement.target}
                  onChange={(e) => setNewAnnouncement({ ...newAnnouncement, target: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select a person</option>
                  <option value="John Doe">John Doe (Student)</option>
                  <option value="Jane Smith">Jane Smith (Student)</option>
                  <option value="Dr. Sarah Smith">Dr. Sarah Smith (Teacher)</option>
                  <option value="Prof. John Johnson">Prof. John Johnson (Teacher)</option>
                </select>
              )}
            </div>
          )}

          <div>
            <label className="block text-sm mb-2 text-gray-700">Title</label>
            <input
              type="text"
              value={newAnnouncement.title}
              onChange={(e) => setNewAnnouncement({ ...newAnnouncement, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter announcement title"
            />
          </div>

          <div>
            <label className="block text-sm mb-2 text-gray-700">Message</label>
            <textarea
              value={newAnnouncement.message}
              onChange={(e) => setNewAnnouncement({ ...newAnnouncement, message: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              rows={4}
              placeholder="Enter announcement message"
            />
          </div>

          <button
            onClick={sendAnnouncement}
            className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <Send className="w-4 h-4" />
            Send Announcement
          </button>
        </div>
      </div>

      {/* Announcements History */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl mb-4 text-gray-900">Recent Announcements</h3>
        <div className="space-y-4">
          {announcements.map((announcement) => (
            <div key={announcement.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-gray-900">{announcement.title}</h4>
                    <span className={`px-3 py-1 rounded-full text-sm ${getTypeColor(announcement.type)}`}>
                      {announcement.type}
                    </span>
                    {announcement.target && (
                      <span className="text-sm text-gray-600">→ {announcement.target}</span>
                    )}
                  </div>
                  <p className="text-gray-700 mb-2">{announcement.message}</p>
                  <p className="text-sm text-gray-500">Sent on {announcement.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
