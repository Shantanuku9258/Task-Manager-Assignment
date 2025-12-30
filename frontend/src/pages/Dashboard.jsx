import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTasks, createTask, updateTask, deleteTask } from '../services/taskService.js';
import AddTaskForm from '../components/AddTaskForm.jsx';
import TaskList from '../components/TaskList.jsx';

const Dashboard = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);        // always an array
  const [loading, setLoading] = useState(true);  // true while fetching
  const [error, setError] = useState(null);      // string message or null
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Fetch tasks once on mount
    const fetchTasksOnMount = async () => {
      await fetchTasks();
    };

    fetchTasksOnMount();
    // Empty dependency array ensures this runs only once
  }, []);

  const fetchTasks = async () => {
    // Read token directly from localStorage inside fetch
    const token = localStorage.getItem('token');

    if (!token) {
      // If token is missing, don't fetch – show a friendly message instead
      setError('You are not authenticated. Please log in again.');
      setTasks([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const data = await getTasks();
      // Ensure tasks is always an array
      setTasks(Array.isArray(data) ? data : []);
      setError(null);
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
      // Set empty array on error to prevent crashes and show friendly error
      setTasks([]);
      setError('Failed to load tasks. Please try again.');
    } finally {
      // Always resolve loading state
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      const newTask = await createTask(taskData);
      setTasks(prevTasks => [newTask, ...(Array.isArray(prevTasks) ? prevTasks : [])]);
    } catch (error) {
      console.error('Failed to create task:', error);
      throw error;
    }
  };

  const handleUpdateTask = async (id, taskData) => {
    try {
      const updatedTask = await updateTask(id, taskData);
      setTasks(prevTasks => 
        Array.isArray(prevTasks) 
          ? prevTasks.map((task) => (task?._id === id ? updatedTask : task))
          : []
      );
    } catch (error) {
      console.error('Failed to update task:', error);
      throw error;
    }
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      await deleteTask(id);
      setTasks(prevTasks => 
        Array.isArray(prevTasks) 
          ? prevTasks.filter((task) => task?._id !== id)
          : []
      );
    } catch (error) {
      alert('Failed to delete task. Please try again.');
      console.error('Failed to delete task:', error);
    }
  };

  const handleLogout = () => {
    // Clear auth data and navigate to login
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  // Safely derive user name from localStorage without depending on AuthContext
  let userName = 'User';
  try {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      if (parsed && typeof parsed === 'object' && parsed.name) {
        userName = parsed.name;
      }
    }
  } catch {
    // If parsing fails, fall back to default name
    userName = 'User';
  }

  // Ensure tasks is always an array before processing
  const safeTasks = Array.isArray(tasks) ? tasks : [];
  const activeTasks = safeTasks.filter(task => task && !task.completed);
  const completedTasks = safeTasks.filter(task => task && task.completed);
  const filteredActiveTasks = searchQuery 
    ? activeTasks.filter(task => 
        task?.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (task?.description && task.description.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : activeTasks;
  const filteredCompletedTasks = searchQuery
    ? completedTasks.filter(task =>
        task?.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (task?.description && task.description.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : completedTasks;

  // Top-level loading state – always show something while data is loading
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <div className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h1 className="text-xl font-bold text-gray-900">Task Manager</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">{userName}</span>
              <button
                onClick={handleLogout}
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors px-4 py-2 rounded-lg hover:bg-gray-50 font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Hello, {userName} 👋
          </h2>
          <p className="text-gray-600">Here's what you need to get done today</p>
        </div>

        {/* Summary Cards */}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Tasks</p>
                  <p className="text-3xl font-bold text-gray-900">{Array.isArray(tasks) ? tasks.length : 0}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Active Tasks</p>
                  <p className="text-3xl font-bold text-blue-600">{Array.isArray(activeTasks) ? activeTasks.length : 0}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Completed</p>
                  <p className="text-3xl font-bold text-gray-500">{Array.isArray(completedTasks) ? completedTasks.length : 0}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tasks..."
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all bg-white shadow-sm"
            />
          </div>
        </div>

        {/* Add Task Form */}
        <AddTaskForm onSubmit={handleCreateTask} />

        {/* Tasks Sections */}
        {error ? (
          // Friendly error state when tasks fail to load or token is missing
          <div className="bg-white rounded-xl border border-red-200 shadow-sm p-8 mt-6 text-center">
            <p className="text-red-600 font-semibold mb-2">Something went wrong</p>
            <p className="text-gray-600 text-sm mb-4">{error}</p>
            <button
              onClick={fetchTasks}
              className="inline-flex items-center px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Retry loading tasks
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Active Tasks Section */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900">Active Tasks</h3>
                {activeTasks.length > 0 && (
                  <span className="text-sm font-medium text-gray-500 bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                    {activeTasks.length} {activeTasks.length === 1 ? 'task' : 'tasks'}
                  </span>
                )}
              </div>
              {filteredActiveTasks.length === 0 ? (
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-12 text-center">
                  <div className="text-gray-300 mb-4">
                    <svg className="w-20 h-20 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-gray-600 font-medium text-lg mb-1">
                    {searchQuery ? 'No active tasks found' : 'All caught up!'}
                  </p>
                  <p className="text-gray-500 text-sm">
                    {searchQuery ? 'Try a different search term.' : 'You have no active tasks. Great job!'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {filteredActiveTasks.map((task) => 
                    task && task._id ? (
                      <TaskCard
                        key={task._id}
                        task={task}
                        onUpdate={handleUpdateTask}
                        onDelete={handleDeleteTask}
                      />
                    ) : null
                  )}
                </div>
              )}
            </div>

            {/* Completed Tasks Section */}
            {completedTasks.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">Completed</h3>
                  <span className="text-sm font-medium text-gray-500 bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                    {completedTasks.length} {completedTasks.length === 1 ? 'task' : 'tasks'}
                  </span>
                </div>
                {filteredCompletedTasks.length === 0 ? (
                  <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 text-center">
                    <p className="text-gray-500 text-sm">No completed tasks match your search.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {filteredCompletedTasks.map((task) => 
                      task && task._id ? (
                        <TaskCard
                          key={task._id}
                          task={task}
                          onUpdate={handleUpdateTask}
                          onDelete={handleDeleteTask}
                        />
                      ) : null
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

