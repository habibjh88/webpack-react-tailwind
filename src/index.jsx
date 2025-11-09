import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const App = () => (
  <div className="flex flex-col items-center justify-center h-screen">
    <h1 className="text-4xl font-bold text-blue-600">
      🚀 React + Webpack + Tailwind
    </h1>
    <p className="mt-4 text-gray-700">All manually configured!</p>
  </div>
);

createRoot(document.getElementById('root')).render(<App />);
