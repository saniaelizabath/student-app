import { useState } from 'react';
import { CheckCircle, Edit2, Trash2, DollarSign } from 'lucide-react';

interface Teacher {
  id: number;
  name: string;
  email: string;
  subject: string;
  approved: boolean;
  salary?: number;
  attendanceRate?: number;
}

export function TeacherManagement() {
  const [teachers, setTeachers] = useState<Teacher[]>([
    { id: 1, name: 'Dr. Sarah Smith', email: 'sarah@teacher.edu', subject: 'Mathematics', approved: true, salary: 5000, attendanceRate: 95 },
    { id: 2, name: 'Prof. John Johnson', email: 'john@teacher.edu', subject: 'Physics', approved: true, salary: 5200, attendanceRate: 98 },
    { id: 3, name: 'Dr. Emily Williams', email: 'emily@teacher.edu', subject: 'Chemistry', approved: false },
  ]);

  const [editingSalary, setEditingSalary] = useState<{ id: number; salary: number } | null>(null);

  const approveTeacher = (id: number) => {
    setTeachers(teachers.map(t => 
      t.id === id ? { ...t, approved: true } : t
    ));
  };

  const updateSalary = (id: number, salary: number) => {
    setTeachers(teachers.map(t => 
      t.id === id ? { ...t, salary } : t
    ));
    setEditingSalary(null);
  };

  const deleteTeacher = (id: number) => {
    if (confirm('Are you sure you want to delete this teacher?')) {
      setTeachers(teachers.filter(t => t.id !== id));
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl mb-6 text-gray-900">👨‍🏫 Teacher Management</h2>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-sm text-gray-600 mb-2">Total Teachers</p>
          <p className="text-3xl text-gray-900">{teachers.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-sm text-gray-600 mb-2">Approved</p>
          <p className="text-3xl text-green-600">{teachers.filter(t => t.approved).length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-sm text-gray-600 mb-2">Pending Approval</p>
          <p className="text-3xl text-yellow-600">{teachers.filter(t => !t.approved).length}</p>
        </div>
      </div>

      {/* Teachers Table */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl mb-4 text-gray-900">All Teachers</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-700">Name</th>
                <th className="text-left py-3 px-4 text-gray-700">Email</th>
                <th className="text-left py-3 px-4 text-gray-700">Subject</th>
                <th className="text-left py-3 px-4 text-gray-700">Salary</th>
                <th className="text-left py-3 px-4 text-gray-700">Attendance</th>
                <th className="text-left py-3 px-4 text-gray-700">Status</th>
                <th className="text-center py-3 px-4 text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map((teacher) => (
                <tr key={teacher.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-900">{teacher.name}</td>
                  <td className="py-3 px-4 text-gray-700">{teacher.email}</td>
                  <td className="py-3 px-4 text-gray-700">{teacher.subject}</td>
                  <td className="py-3 px-4">
                    {editingSalary?.id === teacher.id ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={editingSalary.salary}
                          onChange={(e) => setEditingSalary({ id: teacher.id, salary: Number(e.target.value) })}
                          className="w-24 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                        <button
                          onClick={() => updateSalary(teacher.id, editingSalary.salary)}
                          className="text-sm px-2 py-1 bg-purple-600 text-white rounded hover:bg-purple-700"
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="text-gray-900">${teacher.salary || '-'}</span>
                        {teacher.approved && (
                          <button
                            onClick={() => setEditingSalary({ id: teacher.id, salary: teacher.salary || 5000 })}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Edit2 className="w-3 h-3 text-gray-600" />
                          </button>
                        )}
                      </div>
                    )}
                  </td>
                  <td className="py-3 px-4 text-gray-700">
                    {teacher.attendanceRate ? `${teacher.attendanceRate}%` : '-'}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      teacher.approved
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {teacher.approved ? 'Approved' : 'Pending'}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-2">
                      {!teacher.approved && (
                        <button
                          onClick={() => approveTeacher(teacher.id)}
                          className="p-2 hover:bg-green-100 rounded-lg transition-colors"
                          title="Approve Teacher"
                        >
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        </button>
                      )}
                      <button
                        onClick={() => deleteTeacher(teacher.id)}
                        className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                        title="Delete Teacher"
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
