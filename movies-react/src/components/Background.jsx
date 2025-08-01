import React from 'react'

const Background = () => {
    return (
        <>

            <div className='bg-black w-full min-h-screen z-0'>
                <img className='object-fit w-full' src="https://imgs.search.brave.com/CFOsddxjRkXU5i_obZ-D3lEtc1z4neoCg3JpFGLcJYc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMubmZseGV4dC5j/b20vZmZlL3NpdGV1/aS92bHYzLzI1OGQw/Zjc3LTIyNDEtNDI4/Mi1iNjEzLTgzNTRh/NzY3NWQxYS93ZWIv/VVMtZW4tMjAyNTA3/MjEtVFJJRkVDVEEt/cGVyc3BlY3RpdmVf/NmQ5Njg3OTctYjc3/My00ZWM0LWFhNjkt/MmE5YzJlNDFhZTk0/X2xhcmdlLmpwZw" alt="" />
                <div className='absolute top-0 w-full min-h-full bg-black opacity-80 z-10' ></div>
                <div className='bg-black w-full min-h-[80px] absolute top-110 opacity-100 blur-xl'></div>
                <div className='bg-black w-full min-h-[310%] absolute top-120 opacity-100'></div>
            </div>

        </>
    )
}

export default Background