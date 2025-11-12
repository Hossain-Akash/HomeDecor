import React from 'react';
import { useNavigate } from 'react-router';

// Simple ErrorPage.jsx
export default function ErrorPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
      <p className="text-gray-600">
        The page you are looking for does not exist.
      </p>

      <button
        onClick={() => navigate(-1)}
        className="px-4 py-2 bg-rose-600 text-white rounded-lg hover:bg-rose-700"
      >
        Go Back
      </button>
    </div>
  );
}
