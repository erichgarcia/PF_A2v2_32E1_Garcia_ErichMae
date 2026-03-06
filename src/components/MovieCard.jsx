export default function MovieCard({ title, year, director, genre, imageUrl }) {
  return (
    <div className="card movie-card h-100 border-0 shadow-sm">
      <img
        src={imageUrl}
        className="card-img-top movie-poster"
        alt={title}
      />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold">{title}</h5>
        <p className="text-muted mb-2">{year}</p>
        <p className="card-text mb-3">
          <strong>Directed by:</strong> {director}
        </p>

        <div className="mt-auto">
          <span className="badge rounded-pill bg-primary px-3 py-2">
            {genre}
          </span>
        </div>
      </div>
    </div>
  )
}