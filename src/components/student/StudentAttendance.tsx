import { Calendar } from 'lucide-react';

export function StudentAttendance() {
  const dailyAttendance = [
    { date: '2026-01-27', subject: 'Mathematics', status: 'Present' },
    { date: '2026-01-27', subject: 'Physics', status: 'Present' },
    { date: '2026-01-28', subject: 'Chemistry', status: 'Present' },
    { date: '2026-01-28', subject: 'English', status: 'Present' },
    { date: '2026-01-29', subject: 'Mathematics', status: 'Present' },
  ];

  const monthlySummary = {
    totalClasses: 48,
    attended: 44,
    percentage: 91.67,
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Monthly Summary */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex items-center gap-3 mb-6">
          <Calendar className="w-6 h-6 text-blue-600" />
          <h2 className="text-2xl text-gray-900">Monthly Attendance Summary</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Total Classes</p>
            <p className="text-3xl text-blue-600">{monthlySummary.totalClasses}</p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Classes Attended</p>
            <p className="text-3xl text-green-600">{monthlySummary.attended}</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Attendance Rate</p>
            <p className="text-3xl text-purple-600">{monthlySummary.percentage}%</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-green-500 to-green-600"
              style={{ width: `${monthlySummary.percentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Daily Attendance */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl mb-4 text-gray-900">Daily Attendance</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-700">Date</th>
                <th className="text-left py-3 px-4 text-gray-700">Subject</th>
                <th className="text-left py-3 px-4 text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {dailyAttendance.map((record, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-900">{record.date}</td>
                  <td className="py-3 px-4 text-gray-700">{record.subject}</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      record.status === 'Present'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Calendar View */}
      <div className="bg-white rounded-lg shadow-md p-6 mt-6">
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
            const hasAttendance = day <= 29 && day >= 20;
            
            return (
              <div
                key={i}
                className={`text-center p-2 rounded-lg ${
                  !isCurrentMonth ? 'text-gray-300' :
                  isToday ? 'bg-blue-600 text-white' :
                  hasAttendance ? 'bg-green-100 text-green-700' :
                  'text-gray-700'
                }`}
              >
                {isCurrentMonth ? day : ''}
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-4 mt-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-100 rounded" />
            <span className="text-gray-600">Present</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-100 rounded" />
            <span className="text-gray-600">Absent</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-600 rounded" />
            <span className="text-gray-600">Today</span>
          </div>
        </div>
      </div>
    </div>
  );
}
