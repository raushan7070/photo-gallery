const PhotoCard = ({ photo, isFav, toggleFav }) => {
  return (
    <div className="border rounded shadow p-2">
    <img
  src={`https://picsum.photos/id/${photo.id}/1000/500`}
  alt={photo.author}
  className="w-full h-56 object-cover rounded"
/>

      <div className="flex justify-between items-center mt-2">
        <p className="text-sm">{photo.author}</p>

        <button
          onClick={() => toggleFav(photo.id)}
          className="text-red-500 text-xl"
        >
          {isFav ? "❤️" : "🤍"}
        </button>
      </div>
    </div>
  );
};

export default PhotoCard;