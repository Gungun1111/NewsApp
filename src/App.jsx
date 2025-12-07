import React, { useState } from 'react'
import Navbar from './components/Navbar'
import NewsBoars from './components/NewsBoars'
const App = () => {
  const [category,setCategory]=useState("general")
  return (
<div>
 <Navbar setCategory={setCategory}/>
 <NewsBoars category={category}/>
</div>
  )
}

export default App