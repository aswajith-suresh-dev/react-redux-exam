import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addRecipe, updateRecipe } from "../redux/slices/recipeSlice";

function RecipeForm({ editRecipe, setEditRecipe }) {
  const dispatch = useDispatch();

  const [recipe, setRecipe] = useState({
    name: "",
    image: "",
    cuisine: "",
  });

  useEffect(() => {
    if (editRecipe) {
      setRecipe({
        name: editRecipe.name,
        image: editRecipe.image,
        cuisine: editRecipe.cuisine,
      });
    }
  }, [editRecipe]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editRecipe) {
      dispatch(
        updateRecipe({
          id: editRecipe.id,
          updatedRecipe: recipe,
        }),
      );

      alert("Recipe updated ");

      setEditRecipe(null);
    } else {
      dispatch(
        addRecipe({
          id: Date.now(),
          ...recipe,
        }),
      );
            alert("Recipe added ");

    }

    setRecipe({
      name: "",
      image: "",
      cuisine: "",
    });
  };

  return (
    <div className="max-w-md mx-auto p-5 bg-white rounded-lg  border m-4">
      <h2 className="text-xl font-semibold mb-4">
        {editRecipe ? "Update Recipe" : "Add Recipe"}
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          placeholder="Recipe Name"
          value={recipe.name}
          onChange={(e) => setRecipe({ ...recipe, name: e.target.value })}
          required
          className="border rounded-md px-3 py-2 outline-none focus:border-blue-500"
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files[0];

            if (file) {
              const reader = new FileReader();

              reader.onloadend = () => {
                setRecipe({ ...recipe, image: reader.result });
              };

              reader.readAsDataURL(file);
            }
          }}
          className="border rounded-md p-2 text-sm"
        />

        <input
          type="text"
          placeholder="Cuisine"
          value={recipe.cuisine}
          onChange={(e) => setRecipe({ ...recipe, cuisine: e.target.value })}
          required
          className="border rounded-md px-3 py-2 outline-none focus:border-blue-500"
        />

        <div className="flex gap-2">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            {editRecipe ? "Update Recipe" : "Add Recipe"}
          </button>

          {editRecipe && (
            <button
              type="button"
              onClick={() => {
                setEditRecipe(null);
                setRecipe({ name: "", image: "", cuisine: "" });
              }}
              className="bg-gray-200 px-4 py-2 rounded-md hover:bg-gray-300 cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default RecipeForm;
