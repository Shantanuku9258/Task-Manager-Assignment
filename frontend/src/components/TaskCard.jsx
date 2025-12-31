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
      <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-md">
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
    <div className={`relative flex items-start gap-4 rounded-2xl bg-white p-4 border ${completed ? 'border-gray-100 bg-gray-50/60' : 'border-gray-100'} shadow-sm hover:shadow-lg transition-transform transform hover:-translate-y-0.5`}> 
      <div className={`w-1.5 rounded-l-2xl ${completed ? 'bg-green-400' : 'bg-indigo-500'} h-full absolute left-0 top-0 bottom-0`} />
      <div className="pl-4 flex-shrink-0 pt-1">
        <input
          type="checkbox"
          checked={completed}
          onChange={handleToggleComplete}
          className="w-5 h-5 rounded border-2 border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500 cursor-pointer"
        />
      </div>
      <div className="flex-1 min-w-0 pl-2">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <h3 className={`font-semibold text-gray-900 text-base leading-tight ${completed ? 'line-through text-gray-400' : ''}`}>
              {task?.title || 'Untitled Task'}
            </h3>
            {task?.description && (
              <p className={`text-sm text-gray-600 mt-1 leading-relaxed ${completed ? 'line-through text-gray-400' : ''}`}>
                {task.description}
              </p>
            )}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {task?.category && (
                <span className="text-xs font-medium bg-indigo-50 text-indigo-700 px-2 py-1 rounded-full">{task.category}</span>
              )}
              {task?.dueDate && (
                <span className="text-xs font-medium bg-red-50 text-red-600 px-2 py-1 rounded-full">
                  Due: {new Date(task.dueDate).toLocaleDateString()}
                </span>
              )}
              {completed && (
                <span className="text-xs font-medium bg-green-50 text-green-700 px-2 py-1 rounded-full">Completed</span>
              )}
            </div>
          </div>

          <div className="flex gap-2 flex-shrink-0">
            <button
              onClick={() => setIsEditing(true)}
              className="text-sm text-indigo-600 hover:text-indigo-700 font-semibold transition-colors px-3 py-1.5 rounded-lg hover:bg-indigo-50"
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
    </div>
  );
};

export default TaskCard;

