import Sticker from "./Sticker"

export default function StickerList({list, onSelect, choiceList, onDbCLick}) {
  return (
    <ul className="stickerList">
      {list.map((sticker, index) => (
        <Sticker 
          key={index} 
          img={sticker.img} 
          label={sticker.label} 
          onClick={() => onSelect(sticker)}
          onDbCLick={() => onDbCLick(sticker)}
          choiceCount={choiceList[sticker.value]}
        />
      ))}
    </ul>
  )
}
