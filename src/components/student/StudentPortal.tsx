import { useState } from 'react';
import { User, Calendar, FileText, TrendingUp, MessageCircle, CheckSquare, ClipboardCheck, LogOut } from 'lucide-react';
import { StudentProfile } from './StudentProfile';
import { ClassDashboard } from './ClassDashboard';
import { AssignmentsTests } from './AssignmentsTests';
import { ProgressDashboard } from './ProgressDashboard';
import { StudentChat } from './StudentChat';
import { TaskScheduler } from './TaskScheduler';
import { StudentAttendance } from './StudentAttendance';

interface StudentPortalProps {
  userData?: any;
  onLogout: () => void;
}

type Tab = 'profile' | 'classes' | 'assignments' | 'progress' | 'chat' | 'tasks' | 'attendance';

export function StudentPortal({ userData, onLogout }: StudentPortalProps) {
  const [activeTab, setActiveTab] = useState<Tab>('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'classes', label: 'Classes', icon: Calendar },
    { id: 'assignments', label: 'Assignments', icon: FileText },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'chat', label: 'Chat', icon: MessageCircle },
    { id: 'tasks', label: 'Task Scheduler', icon: CheckSquare },
    { id: 'attendance', label: 'Attendance', icon: ClipboardCheck },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl text-gray-900">🎓 Student Portal</h1>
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
                      ? 'border-blue-600 text-blue-600'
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
        {activeTab === 'profile' && <StudentProfile userData={userData} />}
        {activeTab === 'classes' && <ClassDashboard />}
        {activeTab === 'assignments' && <AssignmentsTests />}
        {activeTab === 'progress' && <ProgressDashboard userData={userData} />}
        {activeTab === 'chat' && <StudentChat />}
        {activeTab === 'tasks' && <TaskScheduler />}
        {activeTab === 'attendance' && <StudentAttendance />}
      </div>
    </div>
  );
}
