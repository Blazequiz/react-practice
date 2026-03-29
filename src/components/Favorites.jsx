export default function Favorites({ favorites }) {

  if (favorites.length === 0) {
    return (
      <div>   
        <h2>Favorites</h2>
        <p>You haven't added any stickers to your favorites yet. Double-click a sticker to add it here!</p>
      </div>
    )
  }

  return (
   <div>
     <h2>Favorites</h2>
     <p>Here are my favorite stickers:</p>
     <ul>
        {favorites.map((item, index) => (
          <li key={index}>
            {item.label}
          </li>
        ))}
     </ul>
   </div>
 )   
}