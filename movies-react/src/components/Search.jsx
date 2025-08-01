import React from 'react'

const Search = ({ searchTerm, setSearchTerm }) => {
    
    return (
        <>
            <div className='relative w-1/2 flex justify-center items-center'>
                <img className='w-[2vw] absolute top-[4vw] left-[13.5vw] ' src="https://imgs.search.brave.com/ESgGc6A5-rwfpflyc_fn0MBfL-MiilD1-kKbRiWQgN4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4x/Lmljb25maW5kZXIu/Y29tL2RhdGEvaWNv/bnMvaGF3Y29ucy8z/Mi82OTg2MjctaWNv/bi0xMTEtc2VhcmNo/LTEyOC5wbmc" alt="" />
                <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                    setSearchTerm(e.target.value)
                }}
                placeholder='Search any movie'
                className='bg-zinc-800 border-amber-50 text-white mt-[3vw] w-1/2 py-[1vw] px-[4vw] rounded-full outline-none' />
            </div>
        </>
    )
}

export default Search