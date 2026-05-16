import React from 'react'

import Home from './components/Home'
import Skills from './components/Skills'
import Resume from './components/Resume'
import About from './components/About'
import Landingpage from './components/Landingpage'

import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

function App() {

  return (

    <div>

      <BrowserRouter>

        <Routes>

          <Route path='/' element={<Landingpage />}>

            <Route index element={<Home />} />

            <Route path='skills' element={<Skills />} />

            <Route path='resume' element={<Resume />} />

            <Route path='about' element={<About />} />

          </Route>

        </Routes>

      </BrowserRouter>

    </div>

  )

}

export default App