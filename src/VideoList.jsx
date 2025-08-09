import React from 'react'

const VideoList = (props) => {
console.log(props.lio);

    let {thumbnailUrl,title}=props.lio
  return (
    <div className="video" onClick={()=>{props.fun(props.lio)}}>
        <img height={200} width={500} src={thumbnailUrl} alt="" />
        <h1>{title}</h1>
    </div>
  ) 
}

export default VideoList