import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';

interface StudentRegistrationProps {
  onComplete: (data: any) => void;
  onBack: () => void;
}

export function StudentRegistration({ onComplete, onBack }: StudentRegistrationProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1
    name: '',
    email: '',
    phone: '',
    parentEmail: '',
    parentPhone: '',
    course: '',
    class: '',
    // Step 2
    favoriteSubject: '',
    studyTime: 'Morning',
    avgHoursDaily: '',
    studyPlan: 'Priority-based',
    focusLevel: 'Medium',
    presentAggregate: '',
    targetAggregate: '',
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step === 1) {
      setStep(2);
    } else {
      onComplete(formData);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-700 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-8">
            <h1 className="text-3xl mb-2 text-gray-900">📝 Student Registration</h1>
            <p className="text-gray-600">Step {step} of 2</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className={`text-sm ${step >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>Basic Details</span>
              <span className={`text-sm ${step >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>Learning Preferences</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-600 transition-all duration-300"
                style={{ width: `${(step / 2) * 100}%` }}
              />
            </div>
          </div>

          {/* Step 1: Basic Details */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2 text-gray-700">Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">Email *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">Phone Number *</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="+1 234 567 8900"
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">Parent Email *</label>
                <input
                  type="email"
                  value={formData.parentEmail}
                  onChange={(e) => handleChange('parentEmail', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="parent.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">Parent Phone Number *</label>
                <input
                  type="tel"
                  value={formData.parentPhone}
                  onChange={(e) => handleChange('parentPhone', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="+1 234 567 8900"
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">Course Planning to Enroll *</label>
                <select
                  value={formData.course}
                  onChange={(e) => handleChange('course', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select a course</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="Science">Science</option>
                  <option value="English">English</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Physics">Physics</option>
                  <option value="Chemistry">Chemistry</option>
                </select>
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">Class *</label>
                <select
                  value={formData.class}
                  onChange={(e) => handleChange('class', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select your class</option>
                  <option value="6">Grade 6</option>
                  <option value="7">Grade 7</option>
                  <option value="8">Grade 8</option>
                  <option value="9">Grade 9</option>
                  <option value="10">Grade 10</option>
                  <option value="11">Grade 11</option>
                  <option value="12">Grade 12</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 2: Learning Preferences */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2 text-gray-700">Favourite Subject *</label>
                <input
                  type="text"
                  value={formData.favoriteSubject}
                  onChange={(e) => handleChange('favoriteSubject', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Mathematics, Science"
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">Preferred Study Time *</label>
                <div className="flex gap-4">
                  {['Morning', 'Afternoon', 'Night'].map((time) => (
                    <label key={time} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="studyTime"
                        value={time}
                        checked={formData.studyTime === time}
                        onChange={(e) => handleChange('studyTime', e.target.value)}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="text-gray-700">{time}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">Avg Hours Spent Daily on Learning *</label>
                <input
                  type="number"
                  value={formData.avgHoursDaily}
                  onChange={(e) => handleChange('avgHoursDaily', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., 3"
                  min="0"
                  max="24"
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">Study Plan Preference *</label>
                <div className="space-y-2">
                  {[
                    { value: 'Difficult → Easy', label: 'Difficult → Easy' },
                    { value: 'Easy → Difficult', label: 'Easy → Difficult' },
                    { value: 'Priority-based', label: 'Priority-based' }
                  ].map((plan) => (
                    <label key={plan.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="studyPlan"
                        value={plan.value}
                        checked={formData.studyPlan === plan.value}
                        onChange={(e) => handleChange('studyPlan', e.target.value)}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="text-gray-700">{plan.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">Focus Level *</label>
                <div className="flex gap-4">
                  {['Low', 'Medium', 'High'].map((level) => (
                    <label key={level} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="focusLevel"
                        value={level}
                        checked={formData.focusLevel === level}
                        onChange={(e) => handleChange('focusLevel', e.target.value)}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="text-gray-700">{level}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">Present Average Aggregate (%) *</label>
                <input
                  type="number"
                  value={formData.presentAggregate}
                  onChange={(e) => handleChange('presentAggregate', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., 75"
                  min="0"
                  max="100"
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">Target / Goal Aggregate (%) *</label>
                <input
                  type="number"
                  value={formData.targetAggregate}
                  onChange={(e) => handleChange('targetAggregate', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., 90"
                  min="0"
                  max="100"
                />
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            {step > 1 && (
              <button
                onClick={() => setStep(1)}
                className="flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous
              </button>
            )}
            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors ml-auto"
            >
              {step === 2 ? (
                <>
                  Complete Registration
                  <Check className="w-4 h-4" />
                </>
              ) : (
                <>
                  Next
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
