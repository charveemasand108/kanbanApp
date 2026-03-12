import React from 'react';
import type { Task, ColumnId } from '../types';
import TaskCard from './TaskCard';

interface ColumnProps {
  column: { id: ColumnId; title: string };
  tasks: Task[];
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onDragStart: (e: React.DragEvent<HTMLDivElement>, id: string) => void;
  onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
  onDrop: (e: React.DragEvent<HTMLDivElement>, columnId: ColumnId) => void;
  isDropTarget: boolean;
}

const Column: React.FC<ColumnProps> = ({ 
  column, 
  tasks, 
  onUpdateTask, 
  onDeleteTask, 
  onDragStart, 
  onDragOver, 
  onDrop,
  isDropTarget 
}) => {
  return (
    <div 
      className={`column ${isDropTarget ? 'column-droppable' : ''}`}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, column.id)}
    >
      <div className="column-header">
        <h2>{column.title}</h2>
        <span className="task-count">{tasks.length}</span>
      </div>
      <div className="column-content">
        {tasks.map(task => (
          <TaskCard 
            key={task.id} 
            task={task} 
            onUpdateTask={onUpdateTask}
            onDeleteTask={onDeleteTask}
            onDragStart={(e) => onDragStart(e, task.id)}
          />
        ))}
        {tasks.length === 0 && (
          <div className="empty-column-placeholder">
            Drop tasks here
          </div>
        )}
      </div>
    </div>
  );
};

export default Column;
