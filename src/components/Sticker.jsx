export default function Sticker({ img, label, onClick, onDbCLick, choiceCount }) { 
  return (
    <li className="sticker" onClick={onClick} onDoubleClick={onDbCLick}>
      <img src={img} alt={label} />
      <p>{label}</p>
      <p>Choices: {choiceCount}</p>
    </li>
  )
}