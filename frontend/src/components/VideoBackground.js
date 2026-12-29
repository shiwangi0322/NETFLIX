
import React from 'react'

const VideoBackground = () => {
    return (
        <div className='w-screen'>
            <iframe
                className='w-screen aspect-video'
                src="https://www.youtube.com/embed/9E3Td8b4hpM?autoplay=1&mute=1"
                title="YouTube video player"
                frameBorder="0"
                allow="autoplay; encrypted-media"
                allowFullScreen
            ></iframe>
        </div>
    )
}

export default VideoBackground