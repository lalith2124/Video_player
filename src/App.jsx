import React, { useState } from 'react'
import Container from './Container'
import VIDEO from "./video.json"
import "./App.css";


const App = () => {
    let [state,setState] = useState(VIDEO)
    let [vid,setVid] = useState(state[0])

    let handlePlay = (max) => {
        console.log(max);
        
        setVid(max.videoUrl)
    }
  return (
    <div>
        <Container fun={handlePlay} state={state} vid={vid}></Container>
    </div>
  )
}

export default App