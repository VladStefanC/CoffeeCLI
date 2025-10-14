import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import api from "../../api/api";

interface Recipe {
  id: number;
  name: string;
  method: string;
  brew_time: string;
  steps: string;
}

export function Favorites() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selected, setSelected] = useState<Recipe | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    setFavorites([]);
    setSelected(null);
    setSelectedIndex(0);

    if (!user) {
      setLoading(false);
      return;
    }

    let mounted = true;

    (async () => {
      try {
        const { data } = await api.get("/users/me/favorites");
        if (mounted) setFavorites(data);
      } catch {
        if (mounted) setError("Could not load favorites.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [user?.id]);

  useEffect(() => {
    if (!favorites.length) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % favorites.length);
      }

      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev === 0 ? favorites.length - 1 : prev - 1
        );
      }

      if (e.key === "Enter") {
        const recipe = favorites[selectedIndex];
        if (recipe) handleSelectRecipe(recipe.id);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [favorites, selectedIndex]);

  const handleSelectRecipe = async (id: number) => {
    try {
      const { data } = await api.get(`/recipes/${id}`, {
        withCredentials: true,
      });
      setSelected(data);
    } catch (error) {
      console.error("Error fetching recipes details : ", error);
    }
  };

  if (!user) return <div>Please log in to see your favorites.</div>;
  if (loading) return <div>Loading favorite recipes…</div>;
  if (error) return <div>{error}</div>;
  if (!favorites.length) return <div>You haven’t saved any favorites yet.</div>;

  return (
    <div>
      <strong>Your Favorite Recipes:</strong>
      <ul className="list-disc ml-4 mt-2">
        {favorites.map((recipe, i) => (
          <li
            key={recipe.id}
            className={
              i === selectedIndex ? "text-orange-300" : "hover:text-orange-400"
            }
          >
            <code>{recipe.name}</code> — {recipe.method} (
            {recipe.brew_time || "n/a"})
          </li>
        ))}
      </ul>

      {selected && selected.steps && (
        <div className="mt-4 border-t border-zinc-700 pt-2">
          <strong>Steps for {selected.name}:</strong>
          <ol className="list-decimal ml-6 mt-2">
            {selected.steps
              .split(/[.,\n]/)
              .filter((s) => s.trim() !== "")
              .map((step, idx) => (
                <li key={idx}>{step.trim()}</li>
              ))}
          </ol>
        </div>
      )}
    </div>
  );
}
