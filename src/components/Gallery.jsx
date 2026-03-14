export default function Gallery({ photos, dispatch, favourites }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {photos.map((photo) => (
        <div
          key={photo.id}
          className="bg-white rounded-lg shadow hover:shadow-lg transition"
        >
          <img
            src={photo.download_url}
            alt={photo.author}
            className="w-full h-48 object-cover rounded-t-lg"
          />

          <div className="p-4 flex justify-between items-center">

            <p className="text-sm font-medium text-gray-700">
              {photo.author}
            </p>

            <button
              onClick={() =>
                dispatch({
                  type: "TOGGLE_FAV",
                  payload: photo,
                })
              }
              className="text-xl"
            >
              {favourites.find((p) => p.id === photo.id) ? "❤️" : "🤍"}
            </button>

          </div>
        </div>
      ))}
    </div>
  );
}