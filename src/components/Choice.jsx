export default function Choice({ selectedSticker }) {
  return (
    <div className="choice">
      {selectedSticker ? (
        <p>You chose: <b><i>{selectedSticker.label}</i></b></p>
      ) : (
        <p>Choose sticker</p>
      )}
    </div>
  )
};
