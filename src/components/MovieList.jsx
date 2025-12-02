import React from 'react'
import MovieCard from './MovieCard'

const MovieList = ({movies}) => {
    if(movies.length === 0) {
        return <p className='text-center text-2xl'>No movies found</p>
    }
  return (
    <div className=' mt-10 flex gap-5 flex-wrap  justify-center items-center'>

        {
            movies.map((movie)=>(
 <MovieCard movie={movie} key={movie.imdbID}/>
            ))
        }
    </div>
  )
}

export default MovieList