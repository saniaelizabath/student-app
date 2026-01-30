interface TeacherProfileProps {
  userData?: any;
}

export function TeacherProfile({ userData }: TeacherProfileProps) {
  const profile = userData || {
    name: 'Dr. Sarah Smith',
    email: 'sarah.smith@teacher.edu',
    phone: '+1 234 567 8900',
    subject: 'Mathematics',
  };

  const stats = {
    totalStudents: 45,
    totalClasses: 12,
    upcomingClasses: 3,
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="flex items-start gap-8 mb-8">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-3xl">
            👩‍🏫
          </div>
          <div className="flex-1">
            <h2 className="text-2xl mb-4 text-gray-900">Teacher Profile</h2>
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
                <label className="block text-sm text-gray-600 mb-1">Phone</label>
                <p className="text-gray-900">{profile.phone}</p>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Subject</label>
                <p className="text-gray-900">{profile.subject}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="border-t border-gray-200 pt-8">
          <h3 className="text-xl mb-4 text-gray-900">Overview</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">Total Students</p>
              <p className="text-3xl text-blue-600">{stats.totalStudents}</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">Total Classes</p>
              <p className="text-3xl text-green-600">{stats.totalClasses}</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">Upcoming Classes</p>
              <p className="text-3xl text-purple-600">{stats.upcomingClasses}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
