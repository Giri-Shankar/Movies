import React, { useEffect, useState } from 'react'
import Search from './Search'
import tmdb from '../api/tmdb'
import axios from 'axios'
import Card from './Card'
import { useDebounce } from "@uidotdev/usehooks";

const Foreground = () => {
    const [searchTerm, setSearchTerm] = useState('')
    const [movieList, setMovieList] = useState([])

    // console.log('Token:', import.meta.env.VITE_ACCESS_TOKEN); // This should not be undefined!

    const debouncedSearchTerm = useDebounce(searchTerm, 400);

    useEffect(() => {

        const searchBasedFetch = async () => {
            try {
                const apiKey = import.meta.env.VITE_API_KEY
                const response = await axios.get(`https://api.themoviedb.org/3/search/movie?with_genres=28&include_video=false&language=en-US&page=1&vote_average.gte=2&query=${debouncedSearchTerm}`, {
                    headers: {
                        Authorization: `Bearer ${import.meta.env.VITE_ACCESS_TOKEN}`,
                        accept: 'application/json',
                    },
                    params: { api_key: apiKey }
                })
                setMovieList(response.data.results.filter(movie => movie.adult === false))
            } catch (err) {
                console.log(err)
            }
        }


        const fetchMovies = async () => {
            try {
                const apiKey = import.meta.env.VITE_API_KEY
                const response = await axios.get('https://api.themoviedb.org/3/discover/movie?with_original_language=kn&region=IN&include_adult=false&include_video=false&language=en-US&vote_average.gte=2&sort_by=popularity.desc', {
                    headers: {
                        Authorization: `Bearer ${import.meta.env.VITE_ACCESS_TOKEN}`,
                        accept: 'application/json',
                    },
                    params: { api_key: apiKey }
                })
                setMovieList(response.data.results)
            } catch (err) {
                console.log(err)
            }
        }

        if (debouncedSearchTerm) {
            searchBasedFetch()
        } else {
            fetchMovies()
        }
    }, [debouncedSearchTerm])

    return (
        <>
            <div className='absolute p-10 top-0 w-full min-h-screen flex flex-col justify-center items-center z-100'>
                <pre className='flex flex-col items-center'>
                    <img className='w-[5vw] h-[8vw] mb-[3vw]' src="https://imgs.search.brave.com/iOjFaE39-IgThtc_fvx_UIVnBeO7Jn0DNHoPM3qvtes/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy8w/LzBjL05ldGZsaXhf/MjAxNV9OX2xvZ28u/c3Zn" alt="" />
                    <h1 className='font-semibold text-white text-[3.7vw]'>Find <span className='bg-gradient-to-r from-zinc-100 to-zinc-500 bg-clip-text text-transparent'>Movies</span> You'll Love</h1>
                    <h1 className='font-semibold text-white text-[3.7vw]'>Without the Hassle</h1>
                </pre>

                <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

                <div className='p-10'>
                    <h3 className='font-bold text-4xl mt-[5vw] bg-gradient-to-b from-zinc-200 to-zinc-700 bg-clip-text text-transparent'>Trending</h3>
                    <div className='flex w-full justify-between flex-wrap mt-[5vw]'>
                        <div className='flex relative'>
                            <h1 className='font-bold text-[10vw] absolute -left-[3.8vw]' style={{ WebkitTextStroke: '1px white' }}>1</h1>
                            <div className='w-[150px] min-h-[220px] bg-zinc-700 p-[10px] rounded-lg z-10'>
                            </div>
                        </div>
                        <div className='flex relative'>
                            <h1 className='font-bold text-[10vw] absolute -left-[3.8vw]' style={{ WebkitTextStroke: '1px white' }}>2</h1>
                            <div className='w-[150px] min-h-[220px] bg-zinc-700 p-[10px] rounded-lg z-10'>
                            </div>
                        </div>
                        <div className='flex relative'>
                            <h1 className='font-bold text-[10vw] absolute -left-[3.8vw]' style={{ WebkitTextStroke: '1px white' }}>3</h1>
                            <div className='w-[150px] min-h-[220px] bg-zinc-700 p-[10px] rounded-lg z-10'>
                            </div>
                        </div>
                        <div className='flex relative'>
                            <h1 className='font-bold text-[10vw] absolute -left-[3.8vw]' style={{ WebkitTextStroke: '1px white' }}>4</h1>
                            <div className='w-[150px] min-h-[220px] bg-zinc-700 p-[10px] rounded-lg z-10'>
                            </div>
                        </div>
                        <div className='flex relative'>
                            <h1 className='font-bold text-[10vw] absolute -left-[3.8vw]' style={{ WebkitTextStroke: '1px white' }}>5</h1>
                            <div className='w-[150px] min-h-[220px] bg-zinc-700 p-[10px] rounded-lg z-10'>
                            </div>
                        </div>
                    </div>

                    <h3 className='font-bold text-4xl mt-[5vw] bg-gradient-to-b from-zinc-200 to-zinc-700 bg-clip-text text-transparent'>Movies</h3>
                    <div className='flex w-full gap-10 flex-wrap mt-[5vw]'>
                        {movieList.map(movie => (
                            <Card movie={movie} />
                        ))}
                    </div>
                </div>
            </div>

        </>
    )
}
export default Foreground