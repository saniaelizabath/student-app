import { useState } from 'react';
import { Users, UserCheck, Calendar, BookOpen, FileText, Megaphone, LogOut } from 'lucide-react';
import { StudentManagement } from './StudentManagement';
import { TeacherManagement } from './TeacherManagement';
import { ClassScheduling } from './ClassScheduling';
import { CourseManagement } from './CourseManagement';
import { Reports } from './Reports';
import { Announcements } from './Announcements';

interface AdminDashboardProps {
  onLogout: () => void;
}

type Tab = 'students' | 'teachers' | 'schedule' | 'courses' | 'reports' | 'announcements';

export function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>('students');

  const tabs = [
    { id: 'students', label: 'Students', icon: Users },
    { id: 'teachers', label: 'Teachers', icon: UserCheck },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl text-gray-900">🛠 Admin Dashboard</h1>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200 overflow-x-auto">
        <div className="container mx-auto px-4">
          <div className="flex gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as Tab)}
                  className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-purple-600 text-purple-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {activeTab === 'students' && <StudentManagement />}
        {activeTab === 'teachers' && <TeacherManagement />}
        {activeTab === 'schedule' && <ClassScheduling />}
        {activeTab === 'courses' && <CourseManagement />}
        {activeTab === 'reports' && <Reports />}
        {activeTab === 'announcements' && <Announcements />}
      </div>
    </div>
  );
}
