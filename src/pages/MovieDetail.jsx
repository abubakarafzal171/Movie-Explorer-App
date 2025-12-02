import {useState , useEffect} from 'react'
import { useParams } from 'react-router-dom'
const MovieDetail = () => {

  const {id} = useParams();

  const [movie , setMovie] = useState(null);

 useEffect(()=>{
async function getMovie() {
  const res = await fetch(`https://www.omdbapi.com/?apikey=ef68f27d&i=${id}`);
const data = await res.json();
setMovie(data)
}
getMovie();
 } , [id])
if(!movie) {
  return <div className='text-2xl text-center'>Loading...</div>
}
  return (
    <div className='my-20 flex flex-col gap-3 items-center justify-center w-[90%] mx-auto'>
      <h2 className='text-amber-300 text-2xl'>{movie.Title}</h2>
      <img src={movie.Poster} alt={movie.Title} />
      <p><strong className='text-amber-300 text-2xl'>Genre:</strong> {movie.Genre}</p>
      <p><strong className='text-amber-300 text-2xl'>Released:</strong> {movie.Released}</p>
      <p><strong className='text-amber-300 text-2xl'>Plot:</strong> {movie.Plot}</p>
    </div>
  )
}

export default MovieDetail