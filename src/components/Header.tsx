import React from 'react';
import { Sun, Moon, Search, PlusCircle } from 'lucide-react';

interface HeaderProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onAddTask: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme, searchQuery, setSearchQuery, onAddTask }) => {
  return (
    <header className="app-header">
      <div className="header-brand">
        <h1>Kanban Flow</h1>
      </div>
      
      <div className="header-controls">
        <div className="search-container">
          <Search className="search-icon" size={18} />
          <input 
            type="text" 
            placeholder="Search tasks..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
        
        <button onClick={onAddTask} className="btn-primary">
          <PlusCircle size={18} />
          <span>New Task</span>
        </button>

        <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme">
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
