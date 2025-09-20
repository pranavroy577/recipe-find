import React from 'react';
import RecipeFormStepper from '../components/RecipeFormStepper';
import RecipeCard from '../components/RecipeCard';
import { useSelector } from 'react-redux';

function AdminDashboard() {
  const recipes = useSelector(state => state.recipes.list);

  return (
    <div className="container">
      <RecipeFormStepper />
      <div className="row mt-4">
        {recipes.map(recipe => (
          <RecipeCard key={recipe.id} recipe={recipe} isAdmin={true} />
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;