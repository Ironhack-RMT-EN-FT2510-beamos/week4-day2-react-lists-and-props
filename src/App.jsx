import Characters from "./components/Characters"
import Container from "./components/Container"
import FoodMenu from "./components/FoodMenu"
import Lists from "./components/Lists"

import { ClockLoader } from "react-spinners";
import ReactPlayer from 'react-player'

function App() {

  return (
    <>
  
      {/* <Lists /> */}

      {/* <Characters /> */}

      {/* <FoodMenu /> */}

      {/* <Container color="darkorange">
        <p>potato</p>
      </Container>

      <Container color="darkred">
        <h1>tomato</h1> 
      </Container>

      <Container color="darkblue">
        <div>
          <h4>Form</h4>
          <div>
            <label htmlFor="">something</label>
            <input type="text" />
          </div>
        </div>
      </Container>

      <Container color="darkgreen">
        <FoodMenu />
      </Container> */}

        <ClockLoader color="darkred" size={70}/>

        <ReactPlayer src='https://youtu.be/dQw4w9WgXcQ' controls={true} volume={0.1} style={{margin: "40px"}}/>

    </>
  )
}

export default App
