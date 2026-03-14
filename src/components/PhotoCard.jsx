export default function PhotoCard({ photo, dispatch, favourites }) {

  const isFav = favourites.find(p => p.id === photo.id);

  return (
    <div className="border rounded overflow-hidden shadow">

      <img
        src={photo.download_url}
        alt={photo.author}
        className="w-full h-48 object-cover"
      />

      <div className="p-3 flex justify-between items-center">

        <p className="text-sm">{photo.author}</p>

        <button
          onClick={() =>
            dispatch({
              type: "TOGGLE_FAV",
              payload: photo
            })
          }
        >
          {isFav ? "❤️" : "🤍"}
        </button>

      </div>

    </div>
  );
}