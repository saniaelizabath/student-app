import { useState } from 'react';
import { Home } from './components/Home';
import { StudentRegistration } from './components/student/StudentRegistration';
import { StudentPortal } from './components/student/StudentPortal';
import { TeacherRegistration } from './components/teacher/TeacherRegistration';
import { TeacherDashboard } from './components/teacher/TeacherDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';

type Page = 'home' | 'student-register' | 'student-portal' | 'teacher-register' | 'teacher-dashboard' | 'admin-dashboard';

interface UserData {
  type?: 'student' | 'teacher' | 'admin';
  data?: any;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [userData, setUserData] = useState<UserData>({});

  const handleRegistrationComplete = (type: 'student' | 'teacher', data: any) => {
    setUserData({ type, data });
    if (type === 'student') {
      setCurrentPage('student-portal');
    } else if (type === 'teacher') {
      setCurrentPage('teacher-dashboard');
    }
  };

  const handleLogout = () => {
    setUserData({});
    setCurrentPage('home');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {currentPage === 'home' && (
        <Home 
          onNavigate={setCurrentPage}
        />
      )}
      {currentPage === 'student-register' && (
        <StudentRegistration 
          onComplete={(data) => handleRegistrationComplete('student', data)}
          onBack={() => setCurrentPage('home')}
        />
      )}
      {currentPage === 'student-portal' && (
        <StudentPortal 
          userData={userData.data}
          onLogout={handleLogout}
        />
      )}
      {currentPage === 'teacher-register' && (
        <TeacherRegistration 
          onComplete={(data) => handleRegistrationComplete('teacher', data)}
          onBack={() => setCurrentPage('home')}
        />
      )}
      {currentPage === 'teacher-dashboard' && (
        <TeacherDashboard 
          userData={userData.data}
          onLogout={handleLogout}
        />
      )}
      {currentPage === 'admin-dashboard' && (
        <AdminDashboard 
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}
