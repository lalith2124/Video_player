import React from 'react'

const VideoPlayer = ({vid}) => {
  return (
    <div>
        <video height={200} width={500} controls autoPlay muted src={vid}></video>
    </div>
  )
}

export default VideoPlayer