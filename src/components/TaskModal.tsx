import React, { useState } from 'react';
import type { Priority, Task } from '../types';
import { X } from 'lucide-react';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Omit<Task, 'id' | 'createdAt' | 'columnId'>) => void;
}

const TaskModal: React.FC<TaskModalProps> = ({ isOpen, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onSave({ title, description, priority });
      setTitle('');
      setDescription('');
      setPriority('medium');
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Create New Task</h2>
          <button className="icon-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="task-form">
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input 
              id="title"
              type="text" 
              value={title} 
              onChange={e => setTitle(e.target.value)} 
              placeholder="Task title"
              required
              autoFocus
            />
          </div>
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea 
              id="description"
              value={description} 
              onChange={e => setDescription(e.target.value)} 
              placeholder="Add more details..."
              rows={3}
            />
          </div>
          <div className="form-group">
            <label>Priority</label>
            <div className="priority-selector">
              {(['low', 'medium', 'high'] as Priority[]).map(p => (
                <label key={p} className={`priority-option priority-${p} ${priority === p ? 'selected' : ''}`}>
                  <input 
                    type="radio" 
                    name="priority" 
                    value={p} 
                    checked={priority === p} 
                    onChange={() => setPriority(p)} 
                  />
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </label>
              ))}
            </div>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={!title.trim()}>Create Task</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
