import MovieCard from "./components/MovieCard"

export default function App() {
  return (
    <div className="container py-5">

      <h1 className="text-center mb-2">Movie Quick-View App</h1>
      <p className="text-center text-muted mb-5">
        A reusable React component using props to display different movie details.
      </p>

      <div className="row g-4">

        <div className="col-md-4">
          <MovieCard
            title="Avengers: Endgame"
            year="2019"
            director="Anthony Russo and Joe Russo"
            genre="Action"
            imageUrl="https://upload.wikimedia.org/wikipedia/en/0/0d/Avengers_Endgame_poster.jpg"
          />
        </div>

        <div className="col-md-4">
          <MovieCard
            title="Avatar: The Way of Water"
            year="2022"
            director="James Cameron"
            genre="Sci-Fi"
            imageUrl="https://upload.wikimedia.org/wikipedia/en/5/5d/Avatar_The_Way_of_Water_poster.jpg"
          />
        </div>

        <div className="col-md-4">
          <MovieCard
            title="Frozen"
            year="2013"
            director="Chris Buck and Jennifer Lee"
            genre="Animation"
            imageUrl="https://upload.wikimedia.org/wikipedia/en/0/05/Frozen_%282013_film%29_poster.jpg"
          />
        </div>

      </div>

    </div>
  )
}