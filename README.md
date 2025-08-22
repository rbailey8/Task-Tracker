# Todo List Application

A simple React.js to-do list application with two main pages and mock API functionality.

## Features

- **Page 1**: View all todo lists with the ability to create new ones
- **Page 2**: Edit individual todo lists (add, remove, toggle items)
- **Mock API**: Simulates database operations that can be easily replaced with real backend calls
- **Responsive Design**: Works on both desktop and mobile devices

## API Structure

The application is designed to work with these API endpoints:

- `GET /lists` - Retrieve all todo lists
- `PUT /lists/:id` - Update a specific todo list
- `POST /lists` - Create a new todo list

Currently, these are implemented as mock functions in `src/services/api.js` that can be easily replaced with real API calls.

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone or download this project
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

Start the development server:
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

### Building for Production

Create a production build:
```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── TodoLists.js      # Page 1: List of all todo lists
│   ├── TodoLists.css     # Styling for TodoLists
│   ├── TodoList.js       # Page 2: Individual todo list editor
│   └── TodoList.css      # Styling for TodoList
├── services/
│   └── api.js            # Mock API service (easily replaceable)
├── App.js                # Main app component with routing
├── App.css               # Main app styling
└── index.js              # App entry point
```

## Replacing Mock API with Real Backend

To connect to a real backend, simply modify the functions in `src/services/api.js`:

```javascript
// Example: Replace mock function with real API call
export const api = {
  getLists: async () => {
    const response = await fetch('/api/lists');
    return response.json();
  },
  
  updateList: async (listId, updatedList) => {
    const response = await fetch(`/api/lists/${listId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedList)
    });
    return response.json();
  },
  
  createList: async (title) => {
    const response = await fetch('/api/lists', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    });
    return response.json();
  }
};
```

## Future Backend Options

This application is designed to work with various backend solutions:

- **Node.js/Express**: Traditional REST API
- **Supabase**: Backend-as-a-service with real-time features
- **Firebase**: Google's backend-as-a-service
- **Any REST API**: The mock structure makes it easy to adapt

## Technologies Used

- React 18
- React Router for navigation
- CSS3 for styling
- Modern JavaScript (ES6+)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
