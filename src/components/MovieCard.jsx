import React from 'react'
import { Link } from 'react-router-dom'

const MovieCard = ({movie}) => {
  return (
    <div className='border flex flex-col items-center justify-center flex-wrap gap-4 '>
       <img src={movie.Poster} alt={movie.Title}  className='object-cover '/> 
       <h1 className='text-xl  text-amber-200'>{movie.Title}</h1>
       <h3 className='font-semibold text-lg'>{movie.year}</h3>
       <Link to={`/movie/${movie.imdbID}`} className='border border-amber-300 mb-5 p-2 rounded-md cursor-pointer hover:bg-amber-300 hover:text-black'>Read More</Link>
    </div>
  )
}

export default MovieCard