import { useState, useEffect } from 'react';

const TaskCard = ({ task, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [completed, setCompleted] = useState(task?.completed || false);

  useEffect(() => {
    if (task) {
      setTitle(task.title || '');
      setDescription(task.description || '');
      setCompleted(task.completed || false);
    }
  }, [task]);

  if (!task || !task._id) {
    return null;
  }

  const handleSave = async () => {
    if (!title.trim() || !task?._id) {
      alert('Task title cannot be empty');
      return;
    }
    
    try {
      await onUpdate(task._id, { title: title.trim(), description: description.trim(), completed });
      setIsEditing(false);
    } catch (error) {
      alert('Failed to update task. Please try again.');
      console.error('Failed to update task:', error);
    }
  };

  const handleCancel = () => {
    setTitle(task?.title || '');
    setDescription(task?.description || '');
    setCompleted(task?.completed || false);
    setIsEditing(false);
  };

  const handleToggleComplete = async () => {
    if (!task?._id) return;
    
    try {
      await onUpdate(task._id, { completed: !completed });
      setCompleted(!completed);
    } catch (error) {
      setCompleted(completed);
      alert('Failed to update task. Please try again.');
      console.error('Failed to update task:', error);
    }
  };

  if (isEditing) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-md">
        <div className="space-y-4">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
            placeholder="Task title"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none bg-white"
            placeholder="Description (optional)"
            rows="3"
          />
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={completed}
              onChange={(e) => setCompleted(e.target.checked)}
              className="rounded cursor-pointer w-4 h-4"
            />
            Mark as completed
          </label>
          <div className="flex gap-3 pt-2">
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-semibold shadow-sm"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="px-4 py-2 bg-gray-200 text-gray-700 text-sm rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-all font-medium"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white border-2 ${completed ? 'border-gray-200 bg-gray-50' : 'border-gray-200'} rounded-xl p-5 shadow-sm hover:shadow-md transition-all ${completed ? 'opacity-75' : ''}`}>
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 pt-0.5">
          <input
            type="checkbox"
            checked={completed}
            onChange={handleToggleComplete}
            className="w-5 h-5 rounded border-2 border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-0 cursor-pointer"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={`font-bold text-gray-900 text-base leading-tight ${completed ? 'line-through text-gray-400' : ''}`}>
            {task?.title || 'Untitled Task'}
          </h3>
          {task?.description && (
            <p className={`text-sm text-gray-600 mt-2 leading-relaxed ${completed ? 'line-through text-gray-400' : ''}`}>
              {task.description}
            </p>
          )}
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={() => setIsEditing(true)}
            className="text-sm text-blue-600 hover:text-blue-700 font-semibold transition-colors px-3 py-1.5 rounded-lg hover:bg-blue-50"
          >
            Edit
          </button>
          <button
            onClick={() => task?._id && onDelete(task._id)}
            className="text-sm text-red-600 hover:text-red-700 font-semibold transition-colors px-3 py-1.5 rounded-lg hover:bg-red-50"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;

