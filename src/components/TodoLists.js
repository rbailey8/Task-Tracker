import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import './TodoLists.css';

function TodoLists() {
  const [lists, setLists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newListTitle, setNewListTitle] = useState('');
  const [creating, setCreating] = useState(false);
  const navigate = useNavigate();

  // Fetch all todo lists on component mount
  useEffect(() => {
    fetchLists();
  }, []);

  const fetchLists = async () => {
    try {
      setLoading(true);
      const response = await api.getLists();
      setLists(response.data);
    } catch (error) {
      console.error('Error fetching lists:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateList = async (e) => {
    e.preventDefault();
    if (!newListTitle.trim()) return;

    try {
      setCreating(true);
      const response = await api.createList(newListTitle.trim());
      setLists([...lists, response.data]);
      setNewListTitle('');
      setShowCreateForm(false);
    } catch (error) {
      console.error('Error creating list:', error);
    } finally {
      setCreating(false);
    }
  };

  const handleListClick = (listId) => {
    navigate(`/list/${listId}`);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="todo-lists">
      <div className="header">
        <h2>My Todo Lists</h2>
        <button 
          className="create-btn"
          onClick={() => setShowCreateForm(true)}
        >
          + New List
        </button>
      </div>

      {showCreateForm && (
        <div className="create-form">
          <form onSubmit={handleCreateList}>
            <input
              type="text"
              placeholder="Enter list title..."
              value={newListTitle}
              onChange={(e) => setNewListTitle(e.target.value)}
              autoFocus
            />
            <div className="form-buttons">
              <button type="submit" disabled={creating}>
                {creating ? 'Creating...' : 'Create'}
              </button>
              <button 
                type="button" 
                onClick={() => {
                  setShowCreateForm(false);
                  setNewListTitle('');
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="lists-container">
        {lists.length === 0 ? (
          <div className="empty-state">
            <p>No todo lists yet. Create your first one!</p>
          </div>
        ) : (
          lists.map(list => (
            <div 
              key={list.id} 
              className="list-card"
              onClick={() => handleListClick(list.id)}
            >
              <h3>{list.title}</h3>
              <div className="list-stats">
                <span>{list.items.length} items</span>
                <span>
                  {list.items.filter(item => item.completed).length} completed
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TodoLists;
