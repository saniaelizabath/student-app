import { Eye } from 'lucide-react';
import { useState } from 'react';

interface StudentProfileProps {
  userData?: any;
}

export function StudentProfile({ userData }: StudentProfileProps) {
  const [showSyllabus, setShowSyllabus] = useState(false);

  // Mock data if no userData provided
  const profile = userData || {
    name: 'John Doe',
    email: 'john.doe@student.edu',
    course: 'Mathematics',
    class: '10',
  };

  const syllabus = [
    { module: 'Module 1', topic: 'Algebra - Linear Equations', duration: '2 weeks', status: 'Completed' },
    { module: 'Module 2', topic: 'Geometry - Triangles', duration: '3 weeks', status: 'In Progress' },
    { module: 'Module 3', topic: 'Trigonometry - Basics', duration: '2 weeks', status: 'Upcoming' },
    { module: 'Module 4', topic: 'Calculus - Introduction', duration: '4 weeks', status: 'Upcoming' },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="flex items-start gap-8">
          <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-3xl">
            👤
          </div>
          <div className="flex-1">
            <h2 className="text-2xl mb-4 text-gray-900">Student Profile</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Name</label>
                <p className="text-gray-900">{profile.name}</p>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Email</label>
                <p className="text-gray-900">{profile.email}</p>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Course Enrolled</label>
                <p className="text-gray-900">{profile.course}</p>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Class</label>
                <p className="text-gray-900">Grade {profile.class}</p>
              </div>
            </div>

            <button
              onClick={() => setShowSyllabus(!showSyllabus)}
              className="flex items-center gap-2 mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Eye className="w-4 h-4" />
              {showSyllabus ? 'Hide Syllabus' : 'View Syllabus'}
            </button>
          </div>
        </div>
      </div>

      {showSyllabus && (
        <div className="bg-white rounded-lg shadow-md p-8 mt-6">
          <h3 className="text-xl mb-4 text-gray-900">Course Syllabus - {profile.course}</h3>
          <div className="space-y-4">
            {syllabus.map((item, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-gray-900">{item.module}</h4>
                    <p className="text-gray-600">{item.topic}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    item.status === 'Completed' ? 'bg-green-100 text-green-700' :
                    item.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {item.status}
                  </span>
                </div>
                <p className="text-sm text-gray-500">Duration: {item.duration}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
