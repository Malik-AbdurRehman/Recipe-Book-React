import { useParams, Link } from 'react-router-dom';
import { recipes } from '../data/recipes';

export default function RecipeDetailPage() {
  const { id } = useParams();
  const recipe = recipes.find(r => r.id === parseInt(id));

  if (!recipe) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-light mb-4">Recipe not found</h1>
          <Link to="/recipes" className="text-gray-700 hover:text-gray-900 underline">
            Back to recipes
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <Link 
          to="/recipes"
          className="inline-block mb-8 px-4 py-2 border border-gray-900 text-gray-900 font-medium hover:bg-gray-50 transition-colors"
        >
          ← Back to Recipes
        </Link>

        <article>
          <h1 className="text-4xl font-light mb-2">{recipe.title}</h1>
          <p className="text-gray-700 text-lg mb-8">{recipe.description}</p>

          <div className="grid grid-cols-3 gap-4 mb-12 pb-8 border-b border-gray-300">
            <div>
              <p className="text-gray-600 text-sm">Prep Time</p>
              <p className="text-2xl font-light">{recipe.prepTime}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Cook Time</p>
              <p className="text-2xl font-light">{recipe.cookTime}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Servings</p>
              <p className="text-2xl font-light">{recipe.servings}</p>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-light mb-6">Ingredients</h2>
            <ul className="space-y-3">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index} className="flex items-start">
                  <span className="inline-block w-2 h-2 bg-gray-900 mt-2 mr-4 flex-shrink-0"></span>
                  <span className="text-gray-800">{ingredient}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-light mb-6">Instructions</h2>
            <ol className="space-y-4">
              {recipe.instructions.map((instruction, index) => (
                <li key={index} className="flex gap-4">
                  <span className="inline-flex w-8 h-8 bg-gray-900 text-white items-center justify-center text-sm font-medium flex-shrink-0">
                    {index + 1}
                  </span>
                  <p className="text-gray-800 pt-1">{instruction}</p>
                </li>
              ))}
            </ol>
          </div>
        </article>
      </div>
    </div>
  );
}
