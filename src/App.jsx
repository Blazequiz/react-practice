import { useState } from 'react'
import './App.css'
import StickerList from './components/StickerList'
import Choice from './components/Choice'
import stickers from './data/stickers.json'
import Favorites from './components/Favorites'

function App() {
  const [favorites, setFavorites] = useState([])
  const [selected, setSelected] = useState(null)
  const [choiceCounter, setChoiceCounter] = useState({
    coding: 0,
    chillinhg: 0,
    astronaut: 0,
    dhthing: 0,
    napping: 0,
    cold: 0,
  })

  return (
    <div>
      <StickerList 
      list={stickers} 
      onSelect={
        (sticker) => {
          setSelected(sticker)

          setChoiceCounter(prev => ({
            ...prev,
            [sticker.value]: prev[sticker.value] + 1
          }))
        }
      } 
      choiceList={choiceCounter}
      onDbCLick={(sticker) => {
        setFavorites(prev => {
          if (prev.includes(sticker)) {
            return prev.filter(item => item !== sticker)
          } else {
            return [...prev, sticker]
            localStorage.setItem('favorites', JSON.stringify([...prev, sticker]))
          }
        })  
      }}
      />
      <Choice selectedSticker={selected}/>
      <Favorites favorites={favorites}/>
    </div>
  )
}

export default App
