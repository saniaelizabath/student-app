import { Calendar as CalendarIcon, Video, ExternalLink } from 'lucide-react';

export function ClassDashboard() {
  const classes = [
    {
      date: '2026-01-29',
      day: 'Today',
      time: '10:00 AM',
      subject: 'Mathematics',
      teacher: 'Dr. Smith',
      type: 'Zoom',
      link: 'https://zoom.us/j/1234567890',
    },
    {
      date: '2026-01-29',
      day: 'Today',
      time: '02:00 PM',
      subject: 'Physics',
      teacher: 'Prof. Johnson',
      type: 'Google Meet',
      link: 'https://meet.google.com/abc-defg-hij',
    },
    {
      date: '2026-01-30',
      day: 'Tomorrow',
      time: '09:00 AM',
      subject: 'Chemistry',
      teacher: 'Dr. Williams',
      type: 'Zoom',
      link: 'https://zoom.us/j/0987654321',
    },
    {
      date: '2026-01-30',
      day: 'Tomorrow',
      time: '11:00 AM',
      subject: 'English',
      teacher: 'Ms. Brown',
      type: 'Google Meet',
      link: 'https://meet.google.com/xyz-abcd-efg',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <CalendarIcon className="w-6 h-6 text-blue-600" />
        <h2 className="text-2xl text-gray-900">Class Schedule</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {classes.map((classItem, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm text-gray-500">{classItem.day}</span>
                  <span className="text-sm text-gray-400">•</span>
                  <span className="text-sm text-gray-500">{classItem.date}</span>
                </div>
                <h3 className="text-xl text-gray-900">{classItem.subject}</h3>
                <p className="text-gray-600">{classItem.teacher}</p>
              </div>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                {classItem.time}
              </span>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex items-center gap-2 text-gray-600">
                <Video className="w-4 h-4" />
                <span className="text-sm">{classItem.type}</span>
              </div>
              <a
                href={classItem.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
              >
                Join Class
                <ExternalLink className="w-4 h-4" />
              </a>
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
            const day = i - 2; // Jan 1 is on Wed
            const isCurrentMonth = day >= 1 && day <= 31;
            const isToday = day === 29;
            const hasClass = [29, 30, 31].includes(day);
            
            return (
              <div
                key={i}
                className={`text-center p-2 rounded-lg ${
                  !isCurrentMonth ? 'text-gray-300' :
                  isToday ? 'bg-blue-600 text-white' :
                  hasClass ? 'bg-blue-100 text-blue-700' :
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
