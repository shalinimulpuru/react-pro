import React from "react"
import { Photo } from "./component/media"
import img1 from './assets/images/image1.jpeg'

function App() {


  return <>
  <p>hiii</p>
  <Photo/>
  <img src={img1} alt="" />
  </>

}

export default App


export class Helloworld extends React.Component{
  render (){
    return <div>
      <p>hello</p>
    </div>

  }
}




