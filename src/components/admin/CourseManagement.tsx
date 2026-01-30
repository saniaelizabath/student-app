import { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';

interface Course {
  id: number;
  name: string;
  description: string;
  duration: string;
  teacher: string;
  students: number;
}

export function CourseManagement() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [courses, setCourses] = useState<Course[]>([
    {
      id: 1,
      name: 'Mathematics - Grade 10',
      description: 'Advanced mathematics including algebra, geometry, and trigonometry',
      duration: '12 months',
      teacher: 'Dr. Sarah Smith',
      students: 45,
    },
    {
      id: 2,
      name: 'Physics - Grade 10',
      description: 'Fundamental physics concepts and practical applications',
      duration: '12 months',
      teacher: 'Prof. John Johnson',
      students: 42,
    },
    {
      id: 3,
      name: 'Chemistry - Grade 10',
      description: 'Introduction to chemistry, chemical reactions, and lab work',
      duration: '12 months',
      teacher: 'Dr. Emily Williams',
      students: 38,
    },
  ]);

  const [newCourse, setNewCourse] = useState({
    name: '',
    description: '',
    duration: '',
    teacher: '',
  });

  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  const addCourse = () => {
    if (newCourse.name && newCourse.description && newCourse.duration && newCourse.teacher) {
      const course: Course = {
        id: Date.now(),
        ...newCourse,
        students: 0,
      };
      setCourses([...courses, course]);
      setNewCourse({ name: '', description: '', duration: '', teacher: '' });
      setShowAddForm(false);
    }
  };

  const updateCourse = () => {
    if (editingCourse) {
      setCourses(courses.map(c => c.id === editingCourse.id ? editingCourse : c));
      setEditingCourse(null);
    }
  };

  const deleteCourse = (id: number) => {
    if (confirm('Are you sure you want to delete this course?')) {
      setCourses(courses.filter(c => c.id !== id));
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl text-gray-900">📚 Course Management</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Course
        </button>
      </div>

      {/* Summary */}
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-sm text-gray-600 mb-2">Total Courses</p>
          <p className="text-3xl text-gray-900">{courses.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-sm text-gray-600 mb-2">Total Students Enrolled</p>
          <p className="text-3xl text-blue-600">{courses.reduce((sum, c) => sum + c.students, 0)}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-sm text-gray-600 mb-2">Average Class Size</p>
          <p className="text-3xl text-purple-600">
            {courses.length > 0 ? Math.round(courses.reduce((sum, c) => sum + c.students, 0) / courses.length) : 0}
          </p>
        </div>
      </div>

      {/* Add Course Form */}
      {showAddForm && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-xl mb-4 text-gray-900">Add New Course</h3>
          <div className="space-y-4 mb-4">
            <div>
              <label className="block text-sm mb-2 text-gray-700">Course Name</label>
              <input
                type="text"
                value={newCourse.name}
                onChange={(e) => setNewCourse({ ...newCourse, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="e.g., Mathematics - Grade 10"
              />
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700">Description</label>
              <textarea
                value={newCourse.description}
                onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                rows={3}
                placeholder="Enter course description"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-2 text-gray-700">Duration</label>
                <input
                  type="text"
                  value={newCourse.duration}
                  onChange={(e) => setNewCourse({ ...newCourse, duration: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="e.g., 12 months"
                />
              </div>
              <div>
                <label className="block text-sm mb-2 text-gray-700">Assigned Teacher</label>
                <select
                  value={newCourse.teacher}
                  onChange={(e) => setNewCourse({ ...newCourse, teacher: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select teacher</option>
                  <option value="Dr. Sarah Smith">Dr. Sarah Smith</option>
                  <option value="Prof. John Johnson">Prof. John Johnson</option>
                  <option value="Dr. Emily Williams">Dr. Emily Williams</option>
                </select>
              </div>
            </div>
          </div>
          <button
            onClick={addCourse}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Add Course
          </button>
        </div>
      )}

      {/* Courses List */}
      <div className="space-y-4">
        {courses.map((course) => (
          <div key={course.id} className="bg-white rounded-lg shadow-md p-6">
            {editingCourse?.id === course.id ? (
              <div className="space-y-4">
                <input
                  type="text"
                  value={editingCourse.name}
                  onChange={(e) => setEditingCourse({ ...editingCourse, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <textarea
                  value={editingCourse.description}
                  onChange={(e) => setEditingCourse({ ...editingCourse, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  rows={3}
                />
                <div className="flex gap-2">
                  <button
                    onClick={updateCourse}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingCourse(null)}
                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl text-gray-900 mb-2">{course.name}</h3>
                    <p className="text-gray-600 mb-3">{course.description}</p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                      <span>👨‍🏫 {course.teacher}</span>
                      <span>⏱️ {course.duration}</span>
                      <span>👥 {course.students} students</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingCourse(course)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      title="Edit Course"
                    >
                      <Edit2 className="w-4 h-4 text-gray-600" />
                    </button>
                    <button
                      onClick={() => deleteCourse(course.id)}
                      className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                      title="Delete Course"
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
