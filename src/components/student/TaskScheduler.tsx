import { useState } from 'react';
import { Plus, CheckCircle2, Circle } from 'lucide-react';

interface Task {
  id: number;
  name: string;
  priority: 'High' | 'Medium' | 'Low';
  difficulty: 'Hard' | 'Medium' | 'Easy';
  timeRequired: number;
  completed: boolean;
}

export function TaskScheduler() {
  const [showAddTask, setShowAddTask] = useState(false);
  const [energyLevel, setEnergyLevel] = useState('Medium');
  const [plannedHours, setPlannedHours] = useState(4);
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, name: 'Complete Math Assignment', priority: 'High', difficulty: 'Hard', timeRequired: 2, completed: false },
    { id: 2, name: 'Review Physics Notes', priority: 'Medium', difficulty: 'Medium', timeRequired: 1, completed: false },
    { id: 3, name: 'Practice English Essay', priority: 'High', difficulty: 'Medium', timeRequired: 1.5, completed: true },
    { id: 4, name: 'Chemistry Lab Report', priority: 'Low', difficulty: 'Easy', timeRequired: 1, completed: false },
  ]);

  const [newTask, setNewTask] = useState({
    name: '',
    priority: 'Medium' as 'High' | 'Medium' | 'Low',
    difficulty: 'Medium' as 'Hard' | 'Medium' | 'Easy',
    timeRequired: 1,
  });

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const addTask = () => {
    if (newTask.name.trim()) {
      const task: Task = {
        id: Date.now(),
        ...newTask,
        completed: false,
      };
      setTasks([...tasks, task]);
      setNewTask({ name: '', priority: 'Medium', difficulty: 'Medium', timeRequired: 1 });
      setShowAddTask(false);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-700';
      case 'Medium': return 'bg-yellow-100 text-yellow-700';
      case 'Low': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Hard': return 'bg-purple-100 text-purple-700';
      case 'Medium': return 'bg-blue-100 text-blue-700';
      case 'Easy': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Mood Check */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-xl mb-4 text-gray-900">📊 Today's Mood Check</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm mb-2 text-gray-700">Energy Level</label>
            <div className="flex gap-3">
              {['Low', 'Medium', 'High'].map((level) => (
                <button
                  key={level}
                  onClick={() => setEnergyLevel(level)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    energyLevel === level
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm mb-2 text-gray-700">Planned Study Hours: {plannedHours}h</label>
            <input
              type="range"
              min="1"
              max="12"
              value={plannedHours}
              onChange={(e) => setPlannedHours(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Tasks List */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl text-gray-900">✅ Task Schedule</h3>
          <button
            onClick={() => setShowAddTask(!showAddTask)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Task
          </button>
        </div>

        {/* Add Task Form */}
        {showAddTask && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm mb-2 text-gray-700">Task Name</label>
                <input
                  type="text"
                  value={newTask.name}
                  onChange={(e) => setNewTask({ ...newTask, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter task name"
                />
              </div>
              <div>
                <label className="block text-sm mb-2 text-gray-700">Time Required (hours)</label>
                <input
                  type="number"
                  value={newTask.timeRequired}
                  onChange={(e) => setNewTask({ ...newTask, timeRequired: Number(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="0.5"
                  step="0.5"
                />
              </div>
              <div>
                <label className="block text-sm mb-2 text-gray-700">Priority</label>
                <select
                  value={newTask.priority}
                  onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as any })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2 text-gray-700">Difficulty</label>
                <select
                  value={newTask.difficulty}
                  onChange={(e) => setNewTask({ ...newTask, difficulty: e.target.value as any })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Hard">Hard</option>
                  <option value="Medium">Medium</option>
                  <option value="Easy">Easy</option>
                </select>
              </div>
            </div>
            <button
              onClick={addTask}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add Task
            </button>
          </div>
        )}

        {/* Tasks */}
        <div className="space-y-3">
          {tasks.map((task) => (
            <div
              key={task.id}
              className={`flex items-center gap-4 p-4 rounded-lg border transition-all ${
                task.completed
                  ? 'bg-gray-50 border-gray-300'
                  : 'bg-white border-gray-200 hover:shadow-md'
              }`}
            >
              <button
                onClick={() => toggleTask(task.id)}
                className="flex-shrink-0"
              >
                {task.completed ? (
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                ) : (
                  <Circle className="w-6 h-6 text-gray-400" />
                )}
              </button>
              <div className="flex-1">
                <p className={`text-gray-900 mb-1 ${task.completed ? 'line-through' : ''}`}>
                  {task.name}
                </p>
                <div className="flex items-center gap-2 text-sm">
                  <span className={`px-2 py-1 rounded ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                  <span className={`px-2 py-1 rounded ${getDifficultyColor(task.difficulty)}`}>
                    {task.difficulty}
                  </span>
                  <span className="text-gray-600">⏱️ {task.timeRequired}h</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="grid md:grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Tasks</p>
              <p className="text-2xl text-gray-900">{tasks.length}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Completed</p>
              <p className="text-2xl text-green-600">{tasks.filter(t => t.completed).length}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Time</p>
              <p className="text-2xl text-blue-600">
                {tasks.filter(t => !t.completed).reduce((sum, t) => sum + t.timeRequired, 0)}h
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
