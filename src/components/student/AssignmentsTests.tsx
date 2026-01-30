import { Upload, ExternalLink, Lock } from 'lucide-react';
import { useState } from 'react';

export function AssignmentsTests() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const assignments = [
    {
      id: 1,
      title: 'Algebra Assignment - Chapter 5',
      subject: 'Mathematics',
      dueDate: '2026-02-05',
      status: 'Pending',
      submitted: false,
    },
    {
      id: 2,
      title: 'Lab Report - Newton\'s Laws',
      subject: 'Physics',
      dueDate: '2026-02-02',
      status: 'Submitted',
      submitted: true,
      submittedDate: '2026-01-28',
    },
    {
      id: 3,
      title: 'Essay - Shakespeare Analysis',
      subject: 'English',
      dueDate: '2026-02-08',
      status: 'Pending',
      submitted: false,
    },
  ];

  const tests = [
    {
      id: 1,
      title: 'Mid-term Math Test',
      subject: 'Mathematics',
      date: '2026-02-10',
      time: '10:00 AM',
      duration: '90 mins',
      type: 'Online',
      link: 'https://test.example.com/math-midterm',
    },
    {
      id: 2,
      title: 'Physics Quiz - Chapter 3',
      subject: 'Physics',
      date: '2026-02-03',
      time: '02:00 PM',
      duration: '30 mins',
      type: 'Online',
      link: 'https://test.example.com/physics-quiz',
    },
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = (assignmentId: number) => {
    if (selectedFile) {
      alert(`Assignment ${assignmentId} submitted: ${selectedFile.name}`);
      setSelectedFile(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Assignments Section */}
      <div className="mb-8">
        <h2 className="text-2xl mb-4 text-gray-900">📝 Assignments</h2>
        <div className="space-y-4">
          {assignments.map((assignment) => (
            <div key={assignment.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl text-gray-900 mb-1">{assignment.title}</h3>
                  <p className="text-gray-600">{assignment.subject}</p>
                  <p className="text-sm text-gray-500 mt-2">Due: {assignment.dueDate}</p>
                  {assignment.submitted && (
                    <p className="text-sm text-green-600 mt-1">
                      ✓ Submitted on {assignment.submittedDate}
                    </p>
                  )}
                </div>
                <span className={`px-3 py-1 rounded-full text-sm ${
                  assignment.submitted 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {assignment.status}
                </span>
              </div>

              {!assignment.submitted && (
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center gap-4">
                    <input
                      type="file"
                      id={`file-${assignment.id}`}
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <label
                      htmlFor={`file-${assignment.id}`}
                      className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                    >
                      <Upload className="w-4 h-4" />
                      Choose File
                    </label>
                    {selectedFile && (
                      <span className="text-sm text-gray-600">{selectedFile.name}</span>
                    )}
                    <button
                      onClick={() => handleUpload(assignment.id)}
                      disabled={!selectedFile}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                    >
                      Submit Assignment
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Tests Section */}
      <div>
        <h2 className="text-2xl mb-4 text-gray-900">🧪 Tests & Quizzes</h2>
        <div className="space-y-4">
          {tests.map((test) => (
            <div key={test.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl text-gray-900 mb-1">{test.title}</h3>
                  <p className="text-gray-600">{test.subject}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                    <span>📅 {test.date}</span>
                    <span>🕐 {test.time}</span>
                    <span>⏱️ {test.duration}</span>
                  </div>
                </div>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                  {test.type}
                </span>
              </div>

              <div className="flex items-center gap-4 border-t border-gray-200 pt-4">
                <a
                  href={test.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Start Test
                  <ExternalLink className="w-4 h-4" />
                </a>
                <label className="flex items-center gap-2 text-sm text-gray-600">
                  <input type="checkbox" className="rounded" />
                  <Lock className="w-4 h-4" />
                  Lock screen during test
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
