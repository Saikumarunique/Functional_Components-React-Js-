import Learn from "./Learn";
import Button from "./Button";

function App() {
  let name = "SAIKUMAR";
  let batch = "April"
  return (
    <>
    <h1>{name} Welcome to the react and your batch is {batch}</h1>
    <Learn></Learn>
      <Button />
    </>
  )
}

export default App;