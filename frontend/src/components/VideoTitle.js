import React from 'react'
import { CiPlay1, CiCircleInfo } from "react-icons/ci";
const VideoTitle = () => {
    return (
        <div className='w-screen absolute text-white pt-[18%] p-12'>
            <h1 className='text-3xl font-bold'>Shiwangi Pandey </h1>
            <p>
                All the Lorem Ipsum generators on the Internet tend to repeat.
            </p>
            <div className='flex mt-8 mx-4'>

                <button className='flex items-center gap-2 px-6 py-2 bg-white text-black rounded-md hover:bg-opacity-80'>
                    <CiPlay1 size="20px" />
                    <span className='ml-1'>Play</span>
                </button>

                <button className='flex items-center gap-2 px-6 py-2 bg-gray-500 bg-opacity-50 text-white rounded-md ml-4'>
                    <CiCircleInfo size="20px" />
                    <span className='ml-1'>Watch later</span>
                </button>

            </div>
        </div>
    )
}

export default VideoTitle
