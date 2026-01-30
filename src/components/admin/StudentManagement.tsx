import { useState } from 'react';
import { Eye, CheckCircle, Edit2, Trash2, Mail } from 'lucide-react';

interface Student {
  id: number;
  name: string;
  email: string;
  course: string;
  class: string;
  approved: boolean;
  monthlyApproval: boolean;
}

export function StudentManagement() {
  const [students, setStudents] = useState<Student[]>([
    { id: 1, name: 'John Doe', email: 'john@student.edu', course: 'Mathematics', class: '10', approved: true, monthlyApproval: true },
    { id: 2, name: 'Jane Smith', email: 'jane@student.edu', course: 'Physics', class: '10', approved: true, monthlyApproval: false },
    { id: 3, name: 'Mike Johnson', email: 'mike@student.edu', course: 'Chemistry', class: '9', approved: false, monthlyApproval: false },
  ]);

  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const approveStudent = (id: number) => {
    setStudents(students.map(s => 
      s.id === id ? { ...s, approved: true } : s
    ));
  };

  const monthlyApprove = (id: number) => {
    setStudents(students.map(s => 
      s.id === id ? { ...s, monthlyApproval: true } : s
    ));
  };

  const sendProgressEmail = (student: Student) => {
    alert(`Progress report sent to parents of ${student.name}`);
  };

  const deleteStudent = (id: number) => {
    if (confirm('Are you sure you want to delete this student?')) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl mb-6 text-gray-900">👩‍🎓 Student Management</h2>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-sm text-gray-600 mb-2">Total Students</p>
          <p className="text-3xl text-gray-900">{students.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-sm text-gray-600 mb-2">Approved</p>
          <p className="text-3xl text-green-600">{students.filter(s => s.approved).length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-sm text-gray-600 mb-2">Pending Approval</p>
          <p className="text-3xl text-yellow-600">{students.filter(s => !s.approved).length}</p>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl mb-4 text-gray-900">All Students</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-700">Name</th>
                <th className="text-left py-3 px-4 text-gray-700">Email</th>
                <th className="text-left py-3 px-4 text-gray-700">Course</th>
                <th className="text-left py-3 px-4 text-gray-700">Class</th>
                <th className="text-left py-3 px-4 text-gray-700">Status</th>
                <th className="text-center py-3 px-4 text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-900">{student.name}</td>
                  <td className="py-3 px-4 text-gray-700">{student.email}</td>
                  <td className="py-3 px-4 text-gray-700">{student.course}</td>
                  <td className="py-3 px-4 text-gray-700">Grade {student.class}</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      student.approved
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {student.approved ? 'Approved' : 'Pending'}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => setSelectedStudent(student)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="View Profile"
                      >
                        <Eye className="w-4 h-4 text-gray-600" />
                      </button>
                      {!student.approved && (
                        <button
                          onClick={() => approveStudent(student.id)}
                          className="p-2 hover:bg-green-100 rounded-lg transition-colors"
                          title="Approve Student"
                        >
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        </button>
                      )}
                      {student.approved && !student.monthlyApproval && (
                        <button
                          onClick={() => monthlyApprove(student.id)}
                          className="p-2 hover:bg-blue-100 rounded-lg transition-colors"
                          title="Monthly Approval"
                        >
                          <CheckCircle className="w-4 h-4 text-blue-600" />
                        </button>
                      )}
                      <button
                        onClick={() => sendProgressEmail(student)}
                        className="p-2 hover:bg-blue-100 rounded-lg transition-colors"
                        title="Send Progress Email"
                      >
                        <Mail className="w-4 h-4 text-blue-600" />
                      </button>
                      <button
                        onClick={() => deleteStudent(student.id)}
                        className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                        title="Delete Student"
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

      {/* Student Profile Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-8 max-w-2xl w-full mx-4">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-2xl text-gray-900">Student Profile</h3>
              <button
                onClick={() => setSelectedStudent(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Name</label>
                <p className="text-gray-900">{selectedStudent.name}</p>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Email</label>
                <p className="text-gray-900">{selectedStudent.email}</p>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Course</label>
                <p className="text-gray-900">{selectedStudent.course}</p>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Class</label>
                <p className="text-gray-900">Grade {selectedStudent.class}</p>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Approval Status</label>
                <p className="text-gray-900">{selectedStudent.approved ? 'Approved' : 'Pending'}</p>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Monthly Approval</label>
                <p className="text-gray-900">{selectedStudent.monthlyApproval ? 'Approved' : 'Not Approved'}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
