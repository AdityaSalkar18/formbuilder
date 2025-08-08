import { BrowserRouter , Routes, Route } from "react-router-dom";
import './App.css'

import FormBuilder from "./components/FormBuilder/FormBuilder";


function App() {
  

  return (
    <>
    <BrowserRouter>
      <Routes>
       
        <Route path="/" element={<FormBuilder />} />
        
      </Routes>
    </BrowserRouter>
      
    </>
  )
}

export default App
