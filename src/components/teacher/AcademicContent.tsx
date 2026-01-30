import { useState } from 'react';
import { Upload, FileText, File } from 'lucide-react';

export function AcademicContent() {
  const [activeTab, setActiveTab] = useState<'notes' | 'assignments' | 'tests'>('notes');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const uploadedContent = {
    notes: [
      { id: 1, title: 'Quadratic Equations - Chapter 5', date: '2026-01-25', downloads: 42 },
      { id: 2, title: 'Algebra Basics', date: '2026-01-20', downloads: 38 },
      { id: 3, title: 'Trigonometry Introduction', date: '2026-01-15', downloads: 35 },
    ],
    assignments: [
      { id: 1, title: 'Assignment 1 - Linear Equations', dueDate: '2026-02-05', submissions: 38 },
      { id: 2, title: 'Assignment 2 - Geometry', dueDate: '2026-02-12', submissions: 0 },
    ],
    tests: [
      { id: 1, title: 'Mid-term Exam - Algebra', date: '2026-02-10', submissions: 0 },
      { id: 2, title: 'Quiz 1 - Quadratic Equations', date: '2026-01-28', submissions: 42 },
    ],
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = (type: string) => {
    if (selectedFile) {
      alert(`${type} uploaded: ${selectedFile.name}`);
      setSelectedFile(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl mb-6 text-gray-900">📂 Academic Content Management</h2>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('notes')}
          className={`px-6 py-3 rounded-lg transition-colors ${
            activeTab === 'notes'
              ? 'bg-green-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          📝 Notes
        </button>
        <button
          onClick={() => setActiveTab('assignments')}
          className={`px-6 py-3 rounded-lg transition-colors ${
            activeTab === 'assignments'
              ? 'bg-green-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          📋 Assignments
        </button>
        <button
          onClick={() => setActiveTab('tests')}
          className={`px-6 py-3 rounded-lg transition-colors ${
            activeTab === 'tests'
              ? 'bg-green-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          🧪 Tests
        </button>
      </div>

      {/* Upload Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-xl mb-4 text-gray-900">
          Upload {activeTab === 'notes' ? 'Notes' : activeTab === 'assignments' ? 'Assignment' : 'Test'}
        </h3>
        <div className="flex items-center gap-4">
          <input
            type="file"
            id="content-upload"
            onChange={handleFileChange}
            className="hidden"
            accept=".pdf,.doc,.docx,.ppt,.pptx"
          />
          <label
            htmlFor="content-upload"
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
          >
            <Upload className="w-4 h-4" />
            Choose File
          </label>
          {selectedFile && (
            <span className="text-sm text-gray-600">{selectedFile.name}</span>
          )}
          <button
            onClick={() => handleUpload(activeTab)}
            disabled={!selectedFile}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Upload
          </button>
        </div>
      </div>

      {/* Content List */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl mb-4 text-gray-900">
          Uploaded {activeTab === 'notes' ? 'Notes' : activeTab === 'assignments' ? 'Assignments' : 'Tests'}
        </h3>
        
        {activeTab === 'notes' && (
          <div className="space-y-3">
            {uploadedContent.notes.map((note) => (
              <div key={note.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="text-gray-900">{note.title}</p>
                    <p className="text-sm text-gray-500">Uploaded: {note.date}</p>
                  </div>
                </div>
                <div className="text-sm text-gray-600">
                  {note.downloads} downloads
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'assignments' && (
          <div className="space-y-3">
            {uploadedContent.assignments.map((assignment) => (
              <div key={assignment.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                <div className="flex items-center gap-3">
                  <File className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="text-gray-900">{assignment.title}</p>
                    <p className="text-sm text-gray-500">Due: {assignment.dueDate}</p>
                  </div>
                </div>
                <div className="text-sm">
                  <span className={`px-3 py-1 rounded-full ${
                    assignment.submissions > 0
                      ? 'bg-green-100 text-green-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {assignment.submissions} submissions
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'tests' && (
          <div className="space-y-3">
            {uploadedContent.tests.map((test) => (
              <div key={test.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                <div className="flex items-center gap-3">
                  <File className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="text-gray-900">{test.title}</p>
                    <p className="text-sm text-gray-500">Date: {test.date}</p>
                  </div>
                </div>
                <div className="text-sm">
                  <span className={`px-3 py-1 rounded-full ${
                    test.submissions > 0
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {test.submissions} submissions
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
