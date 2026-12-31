import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRecipies, deleteRecipe } from "./redux/slices/recipeSlice";
import RecipeForm from "./components/RecipeForm";
import { searchRecipe } from "./redux/slices/recipeSlice";
import { FaSearch } from "react-icons/fa";
function Home() {
  const dispatch = useDispatch();
  const [editRecipe, setEditRecipe] = useState(null);
  useEffect(() => {
    dispatch(fetchRecipies());
  }, [dispatch]);
  const handleDelete = (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this recipe?");

  if (confirmDelete) {
    dispatch(deleteRecipe(id));
    alert("Recipe deleted");
  }
};
  const { recipies, error, loading, search } = useSelector(
    (state) => state.recipes,
  );

  if (loading) return <h2 className="text-center">Loading...</h2>;
  if (error) return <h2>{error}</h2>;
  const filteredRecipes = recipies.filter((recipe) =>
    recipe.cuisine.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <h2 className="text-center text-3xl m-4">Cuisines</h2>
      <div className="flex items-center gap-2 border rounded-md px-3 py-2 w-100 mx-auto">
        <input
          type="text"
          placeholder="Search by cuisine..."
          value={search}
          onChange={(e) => dispatch(searchRecipe(e.target.value))}
          className="outline-none w-full"
        />

        <FaSearch className="text-gray-500" />
      </div>
      <RecipeForm editRecipe={editRecipe} setEditRecipe={setEditRecipe} />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 m-2 ">
        {filteredRecipes.map((recipe) => (
          <div key={recipe.id} className="border-2 border-gray-600 rounded-2xl">
            <img
              src={recipe.image}
              alt={recipe.name}
              className="w-full h-48 object-cover rounded-t-2xl"
            />
            <h3 className="text-center">{recipe.name}</h3>

            <p className="text-center">Cuisine: {recipe.cuisine}</p>
            <div className="flex justify-around p-3">
              <button
                onClick={() => handleDelete(recipe.id)}
                className="border border-2 p-2 rounded-xl bg-red-600 text-white cursor-pointer"
              >
                Delete
              </button>
              <button
                onClick={() => setEditRecipe(recipe)}
                className="border border-2 p-2 px-4 rounded-xl bg-emerald-600 text-white cursor-pointer"
              >
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Home;
