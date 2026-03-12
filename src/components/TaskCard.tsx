import React, { useState } from 'react';
import type { Task } from '../types';
import { Edit2, Trash2 } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onDragStart: (e: React.DragEvent<HTMLDivElement>) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onUpdateTask, onDeleteTask, onDragStart }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDesc, setEditDesc] = useState(task.description || '');

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdateTask({ ...task, title: editTitle, description: editDesc });
      setIsEditing(false);
    }
  };

  const priorityColorClass = `priority-${task.priority}`;

  if (isEditing) {
    return (
      <div className="task-card editing">
        <input 
          autoFocus
          className="edit-input title-input"
          value={editTitle}
          onChange={e => setEditTitle(e.target.value)}
          placeholder="Task title..."
        />
        <textarea 
          className="edit-input desc-input"
          value={editDesc}
          onChange={e => setEditDesc(e.target.value)}
          placeholder="Description (optional)"
          rows={3}
        />
        <div className="edit-actions">
          <button className="btn-save" onClick={handleSave}>Save</button>
          <button className="btn-cancel" onClick={() => setIsEditing(false)}>Cancel</button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="task-card" 
      draggable 
      onDragStart={onDragStart}
    >
      <div className="task-header">
        <span className={`priority-tag ${priorityColorClass}`}>
          {task.priority}
        </span>
        <div className="task-actions">
          <button className="icon-btn edit-btn" onClick={() => setIsEditing(true)}>
            <Edit2 size={14} />
          </button>
          <button className="icon-btn dest-btn" onClick={() => onDeleteTask(task.id)}>
            <Trash2 size={14} />
          </button>
        </div>
      </div>
      <h3 className="task-title">{task.title}</h3>
      {task.description && <p className="task-desc">{task.description}</p>}
    </div>
  );
};

export default TaskCard;
