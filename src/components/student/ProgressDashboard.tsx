import { TrendingUp, Target, Award } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface ProgressDashboardProps {
  userData?: any;
}

export function ProgressDashboard({ userData }: ProgressDashboardProps) {
  const currentAggregate = userData?.presentAggregate || 75;
  const targetAggregate = userData?.targetAggregate || 90;

  const testScores = [
    { id: 1, subject: 'Mathematics', test: 'Quiz 1', score: 85, maxScore: 100, date: '2026-01-15' },
    { id: 2, subject: 'Physics', test: 'Mid-term', score: 78, maxScore: 100, date: '2026-01-18' },
    { id: 3, subject: 'Chemistry', test: 'Assignment 1', score: 92, maxScore: 100, date: '2026-01-22' },
    { id: 4, subject: 'English', test: 'Essay', score: 88, maxScore: 100, date: '2026-01-25' },
    { id: 5, subject: 'Mathematics', test: 'Quiz 2', score: 90, maxScore: 100, date: '2026-01-28' },
  ];

  const performanceData = [
    { month: 'Sep', aggregate: 70 },
    { month: 'Oct', aggregate: 72 },
    { month: 'Nov', aggregate: 74 },
    { month: 'Dec', aggregate: 75 },
    { month: 'Jan', aggregate: 78 },
  ];

  const subjectPerformance = [
    { subject: 'Math', score: 85 },
    { subject: 'Physics', score: 78 },
    { subject: 'Chemistry', score: 92 },
    { subject: 'English', score: 88 },
    { subject: 'CS', score: 82 },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-gray-900">Current Aggregate</h3>
          </div>
          <p className="text-3xl text-blue-600">{currentAggregate}%</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <Target className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-gray-900">Target Aggregate</h3>
          </div>
          <p className="text-3xl text-green-600">{targetAggregate}%</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
              <Award className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="text-gray-900">To Goal</h3>
          </div>
          <p className="text-3xl text-purple-600">+{targetAggregate - currentAggregate}%</p>
        </div>
      </div>

      {/* Progress Chart */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h3 className="text-xl mb-4 text-gray-900">Overall Performance Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="aggregate" 
              stroke="#3b82f6" 
              strokeWidth={2}
              name="Aggregate %" 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Subject Performance */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h3 className="text-xl mb-4 text-gray-900">Subject-wise Performance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={subjectPerformance}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="subject" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Legend />
            <Bar dataKey="score" fill="#3b82f6" name="Score %" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Test Scores */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl mb-4 text-gray-900">Recent Test Scores</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-700">Subject</th>
                <th className="text-left py-3 px-4 text-gray-700">Test</th>
                <th className="text-left py-3 px-4 text-gray-700">Score</th>
                <th className="text-left py-3 px-4 text-gray-700">Date</th>
                <th className="text-left py-3 px-4 text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {testScores.map((score) => {
                const percentage = (score.score / score.maxScore) * 100;
                const status = percentage >= 90 ? 'Excellent' : percentage >= 75 ? 'Good' : percentage >= 60 ? 'Average' : 'Needs Improvement';
                const statusColor = percentage >= 90 ? 'text-green-600' : percentage >= 75 ? 'text-blue-600' : percentage >= 60 ? 'text-yellow-600' : 'text-red-600';
                
                return (
                  <tr key={score.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-gray-900">{score.subject}</td>
                    <td className="py-3 px-4 text-gray-700">{score.test}</td>
                    <td className="py-3 px-4 text-gray-900">
                      {score.score}/{score.maxScore} ({percentage.toFixed(0)}%)
                    </td>
                    <td className="py-3 px-4 text-gray-600">{score.date}</td>
                    <td className={`py-3 px-4 ${statusColor}`}>{status}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
