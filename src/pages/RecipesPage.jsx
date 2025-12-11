import { Link } from 'react-router-dom';
import { recipes } from '../data/recipes';

export default function RecipesPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-4xl font-light">All Recipes</h1>
          <Link 
            to="/"
            className="px-4 py-2 border border-gray-900 text-gray-900 font-medium hover:bg-gray-50 transition-colors"
          >
            Home
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map((recipe) => (
            <Link
              key={recipe.id}
              to={`/recipe/${recipe.id}`}
              className="block p-6 border border-gray-300 hover:border-gray-900 hover:shadow-lg transition-all"
            >
              <h2 className="text-xl font-medium mb-2">{recipe.title}</h2>
              <p className="text-gray-700 mb-4">{recipe.description}</p>
              <div className="flex gap-4 text-sm text-gray-600">
                <span>Prep: {recipe.prepTime}</span>
                <span>Cook: {recipe.cookTime}</span>
                <span>Serves: {recipe.servings}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
