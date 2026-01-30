import { GraduationCap, Users, Shield } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl mb-4 text-gray-900">📚 EduManage System</h1>
          <p className="text-xl text-gray-700">Complete Educational Management Platform</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Student Module */}
          <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                <GraduationCap className="w-10 h-10 text-blue-600" />
              </div>
            </div>
            <h2 className="text-2xl text-center mb-4 text-gray-900">Student Module</h2>
            <p className="text-gray-600 text-center mb-6">Register, attend classes, track progress, and manage assignments</p>
            <div className="space-y-3">
              <button
                onClick={() => onNavigate('student-register')}
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Register as Student
              </button>
              <button
                onClick={() => onNavigate('student-portal')}
                className="w-full bg-blue-100 text-blue-700 py-3 rounded-lg hover:bg-blue-200 transition-colors"
              >
                Student Login (Demo)
              </button>
            </div>
          </div>

          {/* Teacher Module */}
          <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                <Users className="w-10 h-10 text-green-600" />
              </div>
            </div>
            <h2 className="text-2xl text-center mb-4 text-gray-900">Teacher Module</h2>
            <p className="text-gray-600 text-center mb-6">Manage classes, upload content, evaluate students, and track attendance</p>
            <div className="space-y-3">
              <button
                onClick={() => onNavigate('teacher-register')}
                className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors"
              >
                Register as Teacher
              </button>
              <button
                onClick={() => onNavigate('teacher-dashboard')}
                className="w-full bg-green-100 text-green-700 py-3 rounded-lg hover:bg-green-200 transition-colors"
              >
                Teacher Login (Demo)
              </button>
            </div>
          </div>

          {/* Admin Module */}
          <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center">
                <Shield className="w-10 h-10 text-purple-600" />
              </div>
            </div>
            <h2 className="text-2xl text-center mb-4 text-gray-900">Admin Module</h2>
            <p className="text-gray-600 text-center mb-6">Manage students, teachers, courses, schedules, and generate reports</p>
            <div className="space-y-3">
              <button
                onClick={() => onNavigate('admin-dashboard')}
                className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition-colors"
              >
                Admin Login (Demo)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
