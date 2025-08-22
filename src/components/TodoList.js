import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import './TodoList.css';

function TodoList() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [list, setList] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newItemText, setNewItemText] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchList();
  }, [id]);

  const fetchList = async () => {
    try {
      setLoading(true);
      const response = await api.getLists();
      const foundList = response.data.find(l => l.id === parseInt(id));
      if (foundList) {
        setList(foundList);
      } else {
        navigate('/lists');
      }
    } catch (error) {
      console.error('Error fetching list:', error);
      navigate('/lists');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleItem = async (itemId) => {
    if (!list) return;

    const updatedItems = list.items.map(item =>
      item.id === itemId ? { ...item, completed: !item.completed } : item
    );

    const updatedList = { ...list, items: updatedItems };
    await saveList(updatedList);
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!newItemText.trim() || !list) return;

    const newItem = {
      id: Date.now(), // Simple ID generation for mock data
      text: newItemText.trim(),
      completed: false
    };

    const updatedList = {
      ...list,
      items: [...list.items, newItem]
    };

    await saveList(updatedList);
    setNewItemText('');
  };

  const handleDeleteItem = async (itemId) => {
    if (!list) return;

    const updatedItems = list.items.filter(item => item.id !== itemId);
    const updatedList = { ...list, items: updatedItems };

    await saveList(updatedList);
  };

  const handleUpdateItemText = async (itemId, newText) => {
    if (!list || !newText.trim()) return;

    const updatedItems = list.items.map(item =>
      item.id === itemId ? { ...item, text: newText.trim() } : item
    );

    const updatedList = { ...list, items: updatedItems };
    await saveList(updatedList);
  };

  const saveList = async (updatedList) => {
    try {
      setSaving(true);
      await api.updateList(parseInt(id), updatedList);
      setList(updatedList);
    } catch (error) {
      console.error('Error saving list:', error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!list) {
    return <div className="error">List not found</div>;
  }

  return (
    <div className="todo-list">
      <div className="header">
        <button className="back-btn" onClick={() => navigate('/lists')}>
          ← Back to Lists
        </button>
        <h2>{list.title}</h2>
        {saving && <span className="saving-indicator">Saving...</span>}
      </div>

      <form onSubmit={handleAddItem} className="add-item-form">
        <input
          type="text"
          placeholder="Add a new item..."
          value={newItemText}
          onChange={(e) => setNewItemText(e.target.value)}
        />
        <button type="submit" disabled={!newItemText.trim()}>
          Add Item
        </button>
      </form>

      <div className="items-container">
        {list.items.length === 0 ? (
          <div className="empty-state">
            <p>No items in this list. Add your first todo item!</p>
          </div>
        ) : (
          list.items.map(item => (
            <div key={item.id} className={`todo-item ${item.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => handleToggleItem(item.id)}
              />
              <input
                type="text"
                value={item.text}
                onChange={(e) => handleUpdateItemText(item.id, e.target.value)}
                className={item.completed ? 'completed-text' : ''}
              />
              <button
                className="delete-btn"
                onClick={() => handleDeleteItem(item.id)}
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>

      <div className="list-stats">
        <span>{list.items.length} total items</span>
        <span>{list.items.filter(item => item.completed).length} completed</span>
        <span>{list.items.filter(item => !item.completed).length} remaining</span>
      </div>
    </div>
  );
}

export default TodoList;
