import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-6xl font-light tracking-tight mb-8">Recipe Book</h1>
        <Link 
          to="/recipes"
          className="inline-block px-8 py-3 bg-gray-900 text-white font-medium hover:bg-gray-800 transition-colors"
        >
          View Recipes
        </Link>
      </div>
    </div>
  );
}
