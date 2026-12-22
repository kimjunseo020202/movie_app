import './Movie.css'

/**
 * @param {{ year: string, title: string, summary: string, poster: string, genres: string[] }} props
 */

function Movie({ title, year, summary, poster }) {
    return (
        <div className="movie">
            <img src={poster} alt={title} title={title} />
            <div className="movie__data">
                <h3 className="movie__title">{title}</h3>
                <h5 className="movie__year">{year}</h5>s
                <ul className="movie__genre">
                    {genres.map((genre, index) => {
                return <li key={index} className="movie__genre">{genre}</li>})}</ul>
                <p className="movie__summary">{summary.slice(0.100)}...</p>
            </div>
        </div>
    )
}

export default Movie