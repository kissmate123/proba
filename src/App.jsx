import { useState } from 'react'
import './App.css'

export const App = () => {

  return (
    <>
      <div className="border">
        Dobozok App
        <BoxComponent kiindulo={2} hatterSzin={"green"} />
        <BoxComponent kiindulo={3} hatterSzin={"blue"} />
        <BoxComponent kiindulo={4} hatterSzin={"red"} />
      </div>
    </>
  )
}
const BoxComponent= ({kiindulo,hatterSzin}) => {
  const [getSzamlalo, setSzamlalo] = useState(kiindulo);
  return (
    <div
      style={{
        width: "150px",
        height: "150px",
        backgroundColor: hatterSzin,
      }}
      className="p-2 m-5 rounded"
      onClick={() => {
        setSzamlalo(getSzamlalo + 1);
      }}> <br /> <br />
      <h1>{getSzamlalo}</h1>
    </div>
  );
}

export default App
