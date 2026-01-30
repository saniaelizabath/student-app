import { useState } from 'react';
import { Send, Paperclip, Image } from 'lucide-react';

export function StudentChat() {
  const [selectedTeacher, setSelectedTeacher] = useState('Dr. Smith');
  const [message, setMessage] = useState('');

  const teachers = [
    { name: 'Dr. Smith', subject: 'Mathematics', online: true },
    { name: 'Prof. Johnson', subject: 'Physics', online: false },
    { name: 'Dr. Williams', subject: 'Chemistry', online: true },
    { name: 'Ms. Brown', subject: 'English', online: true },
  ];

  const messages = [
    {
      id: 1,
      sender: 'Dr. Smith',
      content: 'Hello! How can I help you today?',
      time: '10:30 AM',
      isTeacher: true,
    },
    {
      id: 2,
      sender: 'You',
      content: 'I have a doubt about quadratic equations from yesterday\'s class.',
      time: '10:32 AM',
      isTeacher: false,
    },
    {
      id: 3,
      sender: 'Dr. Smith',
      content: 'Of course! Which part are you finding difficult?',
      time: '10:33 AM',
      isTeacher: true,
    },
    {
      id: 4,
      sender: 'You',
      content: 'The discriminant part and how to determine the nature of roots.',
      time: '10:35 AM',
      isTeacher: false,
    },
    {
      id: 5,
      sender: 'Dr. Smith',
      content: 'Great question! The discriminant is b²-4ac. If it\'s positive, you get two real roots. If zero, one real root. If negative, complex roots.',
      time: '10:37 AM',
      isTeacher: true,
    },
  ];

  const handleSendMessage = () => {
    if (message.trim()) {
      alert(`Message sent to ${selectedTeacher}: ${message}`);
      setMessage('');
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-3 gap-6">
        {/* Teachers List */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-4">
            <h3 className="text-lg mb-4 text-gray-900">Teachers</h3>
            <div className="space-y-2">
              {teachers.map((teacher) => (
                <button
                  key={teacher.name}
                  onClick={() => setSelectedTeacher(teacher.name)}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    selectedTeacher === teacher.name
                      ? 'bg-blue-100 border-2 border-blue-500'
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center text-sm">
                        {teacher.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                        teacher.online ? 'bg-green-500' : 'bg-gray-400'
                      }`} />
                    </div>
                    <div>
                      <p className="text-gray-900">{teacher.name}</p>
                      <p className="text-sm text-gray-600">{teacher.subject}</p>
                    </div>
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
                  {selectedTeacher.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-gray-900">{selectedTeacher}</p>
                  <p className="text-sm text-green-600">● Online</p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.isTeacher ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[70%] rounded-lg p-3 ${
                      msg.isTeacher
                        ? 'bg-gray-100 text-gray-900'
                        : 'bg-blue-600 text-white'
                    }`}
                  >
                    <p className="mb-1">{msg.content}</p>
                    <p className={`text-xs ${
                      msg.isTeacher ? 'text-gray-500' : 'text-blue-100'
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
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={handleSendMessage}
                  className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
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
