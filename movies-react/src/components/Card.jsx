import React from 'react'

const Card = ({ movie }) => {
    return (
        <div className='w-[200px] min-h-[270px] bg-zinc-700 p-[10px] rounded-lg'>
            <div key={movie.key}>   
                <div className='bg-zinc-500 w-full h-[50%] mb-[1vw] rounded-lg'><img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt="" /></div>
                <h3 className='text-white font-semibold uppercase overflow-hidden'>{movie.title}</h3>
                <div className='text-white font-semibold mt-[]'>{movie.vote_average}</div>
            </div>
        </div>
    )
}

export default Card