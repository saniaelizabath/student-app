import { useState } from 'react';
import { Plus, Upload, BookOpen, Edit2 } from 'lucide-react';

export function SyllabusManagement() {
  const [showAddModule, setShowAddModule] = useState(false);
  const [syllabusModules, setSyllabusModules] = useState([
    {
      id: 1,
      course: 'Mathematics - Grade 10',
      module: 'Module 1',
      topic: 'Algebra - Linear Equations',
      duration: '2 weeks',
      status: 'Completed',
    },
    {
      id: 2,
      course: 'Mathematics - Grade 10',
      module: 'Module 2',
      topic: 'Geometry - Triangles',
      duration: '3 weeks',
      status: 'In Progress',
    },
    {
      id: 3,
      course: 'Mathematics - Grade 10',
      module: 'Module 3',
      topic: 'Trigonometry - Basics',
      duration: '2 weeks',
      status: 'Upcoming',
    },
  ]);

  const [newModule, setNewModule] = useState({
    course: 'Mathematics - Grade 10',
    module: '',
    topic: '',
    duration: '',
    status: 'Upcoming',
  });

  const addModule = () => {
    if (newModule.module && newModule.topic && newModule.duration) {
      const module = {
        id: Date.now(),
        ...newModule,
      };
      setSyllabusModules([...syllabusModules, module]);
      setNewModule({ course: 'Mathematics - Grade 10', module: '', topic: '', duration: '', status: 'Upcoming' });
      setShowAddModule(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-700';
      case 'In Progress': return 'bg-blue-100 text-blue-700';
      case 'Upcoming': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <BookOpen className="w-6 h-6 text-green-600" />
          <h2 className="text-2xl text-gray-900">Syllabus Management</h2>
        </div>
        <button
          onClick={() => setShowAddModule(!showAddModule)}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Module
        </button>
      </div>

      {/* Upload Syllabus Document */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-xl mb-4 text-gray-900">Upload Complete Syllabus Document</h3>
        <div className="flex items-center gap-4">
          <input
            type="file"
            id="syllabus-upload"
            className="hidden"
            accept=".pdf,.doc,.docx"
          />
          <label
            htmlFor="syllabus-upload"
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
          >
            <Upload className="w-4 h-4" />
            Choose File
          </label>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
            <option value="Mathematics - Grade 10">Mathematics - Grade 10</option>
            <option value="Mathematics - Grade 9">Mathematics - Grade 9</option>
            <option value="Mathematics - Grade 11">Mathematics - Grade 11</option>
          </select>
          <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            Upload
          </button>
        </div>
      </div>

      {/* Add Module Form */}
      {showAddModule && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-xl mb-4 text-gray-900">Add New Module</h3>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm mb-2 text-gray-700">Course</label>
              <select
                value={newModule.course}
                onChange={(e) => setNewModule({ ...newModule, course: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="Mathematics - Grade 10">Mathematics - Grade 10</option>
                <option value="Mathematics - Grade 9">Mathematics - Grade 9</option>
                <option value="Mathematics - Grade 11">Mathematics - Grade 11</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700">Module</label>
              <input
                type="text"
                value={newModule.module}
                onChange={(e) => setNewModule({ ...newModule, module: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="e.g., Module 4"
              />
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700">Topic</label>
              <input
                type="text"
                value={newModule.topic}
                onChange={(e) => setNewModule({ ...newModule, topic: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter topic name"
              />
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700">Duration</label>
              <input
                type="text"
                value={newModule.duration}
                onChange={(e) => setNewModule({ ...newModule, duration: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="e.g., 2 weeks"
              />
            </div>
          </div>
          <button
            onClick={addModule}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Add Module
          </button>
        </div>
      )}

      {/* Syllabus Modules */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl mb-4 text-gray-900">Course Modules</h3>
        <div className="space-y-3">
          {syllabusModules.map((module) => (
            <div key={module.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-gray-900">{module.module}</h4>
                    <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(module.status)}`}>
                      {module.status}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-1">{module.topic}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>📚 {module.course}</span>
                    <span>⏱️ {module.duration}</span>
                  </div>
                </div>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Edit2 className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
