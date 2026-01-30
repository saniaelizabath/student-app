import { Download } from 'lucide-react';

export function Reports() {
  const studentAttendance = [
    { name: 'John Doe', grade: '10', totalClasses: 48, attended: 44, percentage: 91.67 },
    { name: 'Jane Smith', grade: '10', totalClasses: 48, attended: 46, percentage: 95.83 },
    { name: 'Mike Johnson', grade: '9', totalClasses: 45, attended: 40, percentage: 88.89 },
  ];

  const teacherAttendance = [
    { name: 'Dr. Sarah Smith', subject: 'Mathematics', totalClasses: 52, attended: 50, percentage: 96.15 },
    { name: 'Prof. John Johnson', subject: 'Physics', totalClasses: 48, attended: 47, percentage: 97.92 },
    { name: 'Dr. Emily Williams', subject: 'Chemistry', totalClasses: 50, attended: 48, percentage: 96.00 },
  ];

  const progressReports = [
    { student: 'John Doe', grade: '10', currentAggregate: 78, targetAggregate: 90, improvement: '+5%' },
    { student: 'Jane Smith', grade: '10', currentAggregate: 92, targetAggregate: 95, improvement: '+3%' },
    { student: 'Mike Johnson', grade: '9', currentAggregate: 75, targetAggregate: 85, improvement: '+7%' },
  ];

  const downloadReport = (type: string) => {
    alert(`Downloading ${type} report...`);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl mb-6 text-gray-900">📊 Reports & Analytics</h2>

      {/* Student Attendance Report */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl text-gray-900">Student Attendance Report</h3>
          <button
            onClick={() => downloadReport('Student Attendance')}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-700">Student Name</th>
                <th className="text-left py-3 px-4 text-gray-700">Grade</th>
                <th className="text-left py-3 px-4 text-gray-700">Total Classes</th>
                <th className="text-left py-3 px-4 text-gray-700">Attended</th>
                <th className="text-left py-3 px-4 text-gray-700">Attendance %</th>
              </tr>
            </thead>
            <tbody>
              {studentAttendance.map((record, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-900">{record.name}</td>
                  <td className="py-3 px-4 text-gray-700">Grade {record.grade}</td>
                  <td className="py-3 px-4 text-gray-700">{record.totalClasses}</td>
                  <td className="py-3 px-4 text-gray-700">{record.attended}</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      record.percentage >= 90 ? 'bg-green-100 text-green-700' :
                      record.percentage >= 75 ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {record.percentage.toFixed(2)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Teacher Attendance Report */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl text-gray-900">Teacher Attendance Report</h3>
          <button
            onClick={() => downloadReport('Teacher Attendance')}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-700">Teacher Name</th>
                <th className="text-left py-3 px-4 text-gray-700">Subject</th>
                <th className="text-left py-3 px-4 text-gray-700">Total Classes</th>
                <th className="text-left py-3 px-4 text-gray-700">Attended</th>
                <th className="text-left py-3 px-4 text-gray-700">Attendance %</th>
              </tr>
            </thead>
            <tbody>
              {teacherAttendance.map((record, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-900">{record.name}</td>
                  <td className="py-3 px-4 text-gray-700">{record.subject}</td>
                  <td className="py-3 px-4 text-gray-700">{record.totalClasses}</td>
                  <td className="py-3 px-4 text-gray-700">{record.attended}</td>
                  <td className="py-3 px-4">
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                      {record.percentage.toFixed(2)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student Progress Report */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl text-gray-900">Student Progress Report</h3>
          <button
            onClick={() => downloadReport('Student Progress')}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-700">Student Name</th>
                <th className="text-left py-3 px-4 text-gray-700">Grade</th>
                <th className="text-left py-3 px-4 text-gray-700">Current Aggregate</th>
                <th className="text-left py-3 px-4 text-gray-700">Target Aggregate</th>
                <th className="text-left py-3 px-4 text-gray-700">Improvement</th>
              </tr>
            </thead>
            <tbody>
              {progressReports.map((record, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-900">{record.student}</td>
                  <td className="py-3 px-4 text-gray-700">Grade {record.grade}</td>
                  <td className="py-3 px-4 text-gray-700">{record.currentAggregate}%</td>
                  <td className="py-3 px-4 text-gray-700">{record.targetAggregate}%</td>
                  <td className="py-3 px-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                      {record.improvement}
                    </span>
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
