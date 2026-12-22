import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import Home from "./pages/Home"

import { Github, About, Contact, Mail, Insta } from "./components/Links"

function App(){


 return(
  <>
  <Router>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<Github />} />
      <Route path="/github" element={<Github />} />
      <Route path="/about" element={<About />} />
      <Route path="/mail" element={<Mail />} />
      <Route path="/insta" element={<Insta />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  </Router>
  </>
 )
}
export default App