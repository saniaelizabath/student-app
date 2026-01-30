import { useState } from 'react';
import { User, Calendar, FileText, CheckSquare, MessageCircle, BookOpen, ClipboardCheck, LogOut } from 'lucide-react';
import { TeacherProfile } from './TeacherProfile';
import { ClassManagement } from './ClassManagement';
import { AcademicContent } from './AcademicContent';
import { Evaluation } from './Evaluation';
import { TeacherChat } from './TeacherChat';
import { SyllabusManagement } from './SyllabusManagement';
import { TeacherAttendance } from './TeacherAttendance';

interface TeacherDashboardProps {
  userData?: any;
  onLogout: () => void;
}

type Tab = 'profile' | 'classes' | 'content' | 'evaluation' | 'chat' | 'syllabus' | 'attendance';

export function TeacherDashboard({ userData, onLogout }: TeacherDashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'classes', label: 'Classes', icon: Calendar },
    { id: 'content', label: 'Content', icon: FileText },
    { id: 'evaluation', label: 'Evaluation', icon: CheckSquare },
    { id: 'chat', label: 'Chat', icon: MessageCircle },
    { id: 'syllabus', label: 'Syllabus', icon: BookOpen },
    { id: 'attendance', label: 'Attendance', icon: ClipboardCheck },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl text-gray-900">👨‍🏫 Teacher Dashboard</h1>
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
                      ? 'border-green-600 text-green-600'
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
        {activeTab === 'profile' && <TeacherProfile userData={userData} />}
        {activeTab === 'classes' && <ClassManagement />}
        {activeTab === 'content' && <AcademicContent />}
        {activeTab === 'evaluation' && <Evaluation />}
        {activeTab === 'chat' && <TeacherChat />}
        {activeTab === 'syllabus' && <SyllabusManagement />}
        {activeTab === 'attendance' && <TeacherAttendance />}
      </div>
    </div>
  );
}
