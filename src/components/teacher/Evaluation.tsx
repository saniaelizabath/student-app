import { useState } from 'react';
import { CheckCircle } from 'lucide-react';

interface Student {
  id: number;
  name: string;
  score?: number;
  evaluated: boolean;
}

export function Evaluation() {
  const [students, setStudents] = useState<Student[]>([
    { id: 1, name: 'John Doe', score: 85, evaluated: true },
    { id: 2, name: 'Jane Smith', score: 92, evaluated: true },
    { id: 3, name: 'Mike Johnson', evaluated: false },
    { id: 4, name: 'Emily Brown', evaluated: false },
    { id: 5, name: 'David Wilson', score: 78, evaluated: true },
  ]);

  const handleScoreChange = (id: number, score: string) => {
    setStudents(students.map(s => 
      s.id === id ? { ...s, score: score ? Number(score) : undefined } : s
    ));
  };

  const handleEvaluate = (id: number) => {
    setStudents(students.map(s => 
      s.id === id && s.score !== undefined ? { ...s, evaluated: true } : s
    ));
  };

  const evaluatedCount = students.filter(s => s.evaluated).length;
  const averageScore = students.filter(s => s.evaluated && s.score).reduce((acc, s) => acc + (s.score || 0), 0) / evaluatedCount;

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl mb-6 text-gray-900">🧪 Test Evaluation & Marks</h2>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-sm text-gray-600 mb-2">Total Students</p>
          <p className="text-3xl text-gray-900">{students.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-sm text-gray-600 mb-2">Evaluated</p>
          <p className="text-3xl text-green-600">{evaluatedCount}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-sm text-gray-600 mb-2">Average Score</p>
          <p className="text-3xl text-blue-600">{averageScore.toFixed(1)}%</p>
        </div>
      </div>

      {/* Evaluation Table */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl mb-4 text-gray-900">Student Evaluations</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-700">Student Name</th>
                <th className="text-left py-3 px-4 text-gray-700">Score (out of 100)</th>
                <th className="text-left py-3 px-4 text-gray-700">Status</th>
                <th className="text-left py-3 px-4 text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-900">{student.name}</td>
                  <td className="py-3 px-4">
                    <input
                      type="number"
                      value={student.score || ''}
                      onChange={(e) => handleScoreChange(student.id, e.target.value)}
                      disabled={student.evaluated}
                      min="0"
                      max="100"
                      className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
                      placeholder="0-100"
                    />
                  </td>
                  <td className="py-3 px-4">
                    {student.evaluated ? (
                      <span className="flex items-center gap-2 text-green-600">
                        <CheckCircle className="w-4 h-4" />
                        Evaluated
                      </span>
                    ) : (
                      <span className="text-yellow-600">Pending</span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    {!student.evaluated && (
                      <button
                        onClick={() => handleEvaluate(student.id)}
                        disabled={student.score === undefined}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed text-sm"
                      >
                        Submit Score
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Grade Distribution */}
      <div className="bg-white rounded-lg shadow-md p-6 mt-6">
        <h3 className="text-xl mb-4 text-gray-900">Grade Distribution</h3>
        <div className="grid md:grid-cols-5 gap-4">
          {[
            { grade: 'A (90-100)', count: students.filter(s => s.score && s.score >= 90).length, color: 'bg-green-500' },
            { grade: 'B (80-89)', count: students.filter(s => s.score && s.score >= 80 && s.score < 90).length, color: 'bg-blue-500' },
            { grade: 'C (70-79)', count: students.filter(s => s.score && s.score >= 70 && s.score < 80).length, color: 'bg-yellow-500' },
            { grade: 'D (60-69)', count: students.filter(s => s.score && s.score >= 60 && s.score < 70).length, color: 'bg-orange-500' },
            { grade: 'F (0-59)', count: students.filter(s => s.score && s.score < 60).length, color: 'bg-red-500' },
          ].map((item) => (
            <div key={item.grade} className="text-center">
              <div className={`w-full h-32 ${item.color} rounded-lg flex items-end justify-center pb-2 text-white text-2xl`}>
                {item.count}
              </div>
              <p className="mt-2 text-sm text-gray-600">{item.grade}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
