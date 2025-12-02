import React, { useEffect, useState , useRef} from 'react'
import MovieList from '../components/MovieList'

const Home = () => {
  const [movies , setMovies] = useState([])
  const [loading , setLoading] = useState([false])
const inputRef = useRef()
  const fetchMovies = async (query)=>{
    setLoading(true)
const res = await fetch(`https://www.omdbapi.com/?apikey=ef68f27d&s=${query}`);
const data = await res.json();
   setMovies(data.Search  || [])
   setLoading(false)
  }

  useEffect(()=>{
    fetchMovies('avengers')
  } , [])
const handleSearch = (e)=>{
  e.preventDefault();
  const query = inputRef.current.value.trim();
  if(query){
    fetchMovies(query)
  }
}
  return (
    <>

<form onSubmit={handleSearch}  className='flex justify-center items-center my-20'>
  <input ref={inputRef} type="text" placeholder='Search for a Movie' className='border py-2 px-6' />
  <button className='bg-amber-300 py-2.5 px-3 text-black font-semibold cursor-pointer'>Search</button>
</form>
{
  loading ? <p className='text-center text-2xl'>Loading...</p> : <MovieList movies={movies}/>
}

    </>
  )
}

export default Home