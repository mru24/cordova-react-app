
import './App.css'

function App({initialCoords}) {

  return (
    <>
      <h1>App ready</h1>
      {initialCoords.lat}/{initialCoords.lng}
    </>
  )
}

export default App


