// Mock API service - can be easily replaced with real backend calls
// This simulates the database operations you'll implement later

// Mock data
let mockTodoLists = [
  {
    id: 1,
    title: "Work Tasks",
    items: [
      { id: 1, text: "Complete project proposal", completed: false },
      { id: 2, text: "Review code changes", completed: true },
      { id: 3, text: "Team meeting at 3 PM", completed: false }
    ]
  },
  {
    id: 2,
    title: "Personal Goals",
    items: [
      { id: 1, text: "Read 30 minutes daily", completed: false },
      { id: 2, text: "Exercise 3 times a week", completed: false },
      { id: 3, text: "Learn React hooks", completed: true }
    ]
  },
  {
    id: 3,
    title: "Shopping List",
    items: [
      { id: 1, text: "Milk", completed: true },
      { id: 2, text: "Bread", completed: false },
      { id: 3, text: "Eggs", completed: false },
      { id: 4, text: "Bananas", completed: true }
    ]
  }
];

let nextId = 4;

// API functions that can be easily replaced with real backend calls
export const api = {
  // GET request to get all todo lists
  getLists: async () => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return { data: mockTodoLists };
  },

  // PUT request to update a todo list
  updateList: async (listId, updatedList) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const index = mockTodoLists.findIndex(list => list.id === listId);
    if (index !== -1) {
      mockTodoLists[index] = { ...mockTodoLists[index], ...updatedList };
      return { data: mockTodoLists[index] };
    }
    throw new Error('List not found');
  },

  // POST request to create a new todo list
  createList: async (title) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const newList = {
      id: nextId++,
      title,
      items: []
    };
    
    mockTodoLists.push(newList);
    return { data: newList };
  }
};

// Export mock data for development/testing
export { mockTodoLists };
