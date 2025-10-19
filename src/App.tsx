import Main from './component/Main';
import { BrowserRouter, Routes, Route } from "react-router-dom"
import About from "./component/About"

const App = () => {
  return (
    <BrowserRouter>
       <Routes>
          <Route path="/" element={<Main/>}/>
          <Route path="/about" element={<About />}/>
       </Routes>
    </BrowserRouter>
  )
}

export default App
