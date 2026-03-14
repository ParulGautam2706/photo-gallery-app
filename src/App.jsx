import { useState, useReducer, useMemo, useCallback } from "react";
import useFetchPhotos from "./hooks/useFetchPhotos";
import { favouritesReducer, initialState } from "./reducers/favouritesReducer";

import Gallery from "./components/Gallery";
import SearchBar from "./components/SearchBar";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";

export default function App() {

  const { photos, loading, error } = useFetchPhotos();

  const [search, setSearch] = useState("");

  const [favourites, dispatch] = useReducer(
    favouritesReducer,
    initialState
  );

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const filteredPhotos = useMemo(() => {
    return photos.filter(photo =>
      photo.author.toLowerCase().includes(search.toLowerCase())
    );
  }, [photos, search]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="max-w-6xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-6 text-center">
  📷 Photo Gallery
</h1>

      <SearchBar value={search} onChange={handleSearch} />

      <Gallery
        photos={filteredPhotos}
        dispatch={dispatch}
        favourites={favourites}
      />

    </div>
  );
}