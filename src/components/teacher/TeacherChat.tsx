import { useState } from 'react';
import { Send, Paperclip, Image } from 'lucide-react';

export function TeacherChat() {
  const [selectedStudent, setSelectedStudent] = useState('John Doe');
  const [message, setMessage] = useState('');

  const students = [
    { name: 'John Doe', class: 'Grade 10', online: true, unread: 2 },
    { name: 'Jane Smith', class: 'Grade 10', online: true, unread: 0 },
    { name: 'Mike Johnson', class: 'Grade 9', online: false, unread: 1 },
    { name: 'Emily Brown', class: 'Grade 10', online: true, unread: 0 },
  ];

  const messages = [
    {
      id: 1,
      sender: 'John Doe',
      content: 'Hello Dr. Smith, I have a doubt about quadratic equations.',
      time: '10:32 AM',
      isStudent: true,
    },
    {
      id: 2,
      sender: 'You',
      content: 'Hi John! Of course, I\'d be happy to help. What part are you finding difficult?',
      time: '10:33 AM',
      isStudent: false,
    },
    {
      id: 3,
      sender: 'John Doe',
      content: 'The discriminant part and how to determine the nature of roots.',
      time: '10:35 AM',
      isStudent: true,
    },
    {
      id: 4,
      sender: 'You',
      content: 'Great question! The discriminant is b²-4ac. If it\'s positive, you get two real roots. If zero, one real root. If negative, complex roots.',
      time: '10:37 AM',
      isStudent: false,
    },
    {
      id: 5,
      sender: 'John Doe',
      content: 'That makes sense! Thank you so much!',
      time: '10:40 AM',
      isStudent: true,
    },
  ];

  const handleSendMessage = () => {
    if (message.trim()) {
      alert(`Message sent to ${selectedStudent}: ${message}`);
      setMessage('');
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl mb-6 text-gray-900">💬 Student Chat</h2>
      
      <div className="grid md:grid-cols-3 gap-6">
        {/* Students List */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-4">
            <h3 className="text-lg mb-4 text-gray-900">Students</h3>
            <div className="space-y-2">
              {students.map((student) => (
                <button
                  key={student.name}
                  onClick={() => setSelectedStudent(student.name)}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    selectedStudent === student.name
                      ? 'bg-green-100 border-2 border-green-500'
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center text-sm">
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                        student.online ? 'bg-green-500' : 'bg-gray-400'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-900">{student.name}</p>
                      <p className="text-sm text-gray-600">{student.class}</p>
                    </div>
                    {student.unread > 0 && (
                      <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs">
                        {student.unread}
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="md:col-span-2">
          <div className="bg-white rounded-lg shadow-md flex flex-col h-[600px]">
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center">
                  {selectedStudent.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-gray-900">{selectedStudent}</p>
                  <p className="text-sm text-green-600">● Online</p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.isStudent ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[70%] rounded-lg p-3 ${
                      msg.isStudent
                        ? 'bg-gray-100 text-gray-900'
                        : 'bg-green-600 text-white'
                    }`}
                  >
                    <p className="mb-1">{msg.content}</p>
                    <p className={`text-xs ${
                      msg.isStudent ? 'text-gray-500' : 'text-green-100'
                    }`}>
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Paperclip className="w-5 h-5 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Image className="w-5 h-5 text-gray-600" />
                </button>
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <button
                  onClick={handleSendMessage}
                  className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
