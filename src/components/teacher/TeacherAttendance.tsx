import { useState } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

interface Student {
  id: number;
  name: string;
  rollNumber: string;
  attendance: 'Present' | 'Absent' | null;
}

export function TeacherAttendance() {
  const [selectedDate, setSelectedDate] = useState('2026-01-29');
  const [students, setStudents] = useState<Student[]>([
    { id: 1, name: 'John Doe', rollNumber: '101', attendance: null },
    { id: 2, name: 'Jane Smith', rollNumber: '102', attendance: null },
    { id: 3, name: 'Mike Johnson', rollNumber: '103', attendance: null },
    { id: 4, name: 'Emily Brown', rollNumber: '104', attendance: null },
    { id: 5, name: 'David Wilson', rollNumber: '105', attendance: null },
  ]);

  const markAttendance = (id: number, status: 'Present' | 'Absent') => {
    setStudents(students.map(s => 
      s.id === id ? { ...s, attendance: status } : s
    ));
  };

  const markAllPresent = () => {
    setStudents(students.map(s => ({ ...s, attendance: 'Present' })));
  };

  const submitAttendance = () => {
    const unmarked = students.filter(s => s.attendance === null);
    if (unmarked.length > 0) {
      alert(`Please mark attendance for all students. ${unmarked.length} student(s) unmarked.`);
    } else {
      alert('Attendance submitted successfully!');
    }
  };

  const presentCount = students.filter(s => s.attendance === 'Present').length;
  const absentCount = students.filter(s => s.attendance === 'Absent').length;
  const attendancePercentage = students.length > 0 ? (presentCount / students.length * 100).toFixed(1) : 0;

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl mb-6 text-gray-900">📌 Student Attendance</h2>

      {/* Date Selection & Summary */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <label className="block text-sm text-gray-600 mb-2">Select Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <button
            onClick={markAllPresent}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Mark All Present
          </button>
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Total Students</p>
            <p className="text-3xl text-blue-600">{students.length}</p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Present</p>
            <p className="text-3xl text-green-600">{presentCount}</p>
          </div>
          <div className="text-center p-4 bg-red-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Absent</p>
            <p className="text-3xl text-red-600">{absentCount}</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Attendance %</p>
            <p className="text-3xl text-purple-600">{attendancePercentage}%</p>
          </div>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl mb-4 text-gray-900">Mark Attendance</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-700">Roll No.</th>
                <th className="text-left py-3 px-4 text-gray-700">Student Name</th>
                <th className="text-center py-3 px-4 text-gray-700">Status</th>
                <th className="text-center py-3 px-4 text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-900">{student.rollNumber}</td>
                  <td className="py-3 px-4 text-gray-900">{student.name}</td>
                  <td className="py-3 px-4 text-center">
                    {student.attendance ? (
                      <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm ${
                        student.attendance === 'Present'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {student.attendance === 'Present' ? (
                          <>
                            <CheckCircle className="w-4 h-4" />
                            Present
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" />
                            Absent
                          </>
                        )}
                      </span>
                    ) : (
                      <span className="text-gray-400">Not marked</span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => markAttendance(student.id, 'Present')}
                        className={`p-2 rounded-lg transition-colors ${
                          student.attendance === 'Present'
                            ? 'bg-green-600 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-green-100'
                        }`}
                      >
                        <CheckCircle className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => markAttendance(student.id, 'Absent')}
                        className={`p-2 rounded-lg transition-colors ${
                          student.attendance === 'Absent'
                            ? 'bg-red-600 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-red-100'
                        }`}
                      >
                        <XCircle className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={submitAttendance}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Submit Attendance
          </button>
        </div>
      </div>
    </div>
  );
}
