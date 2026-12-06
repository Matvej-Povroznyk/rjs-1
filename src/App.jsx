
import './App.css'
const myName = "Matvej"
const favouriteSite = {
  name: "YouTube",
  url: "https://www.youtube.com"
}
const imageUrl = "https://cdn.pixabay.com/photo/2025/02/04/23/03/fish-9382908_1280.jpg"
const imageAlt = "Clownfish"

const firstNumber = 5;
const secondNumber = 10;
const colors = [
  "red",
  "green",
  "blue",
  "black",
  "white"
]

const App = function () {
  return (
    <>
      <h1>{myName}</h1>
      <p>Ласкаво просимо до нашого сайту!</p>
      <img src={imageUrl} alt={imageAlt} />
      <a href={favouriteSite.url} target="_blank" rel="noopener noreferrer">
        {favouriteSite.name}
      </a>
      <p>Сума {firstNumber} та {secondNumber} дорівнює {firstNumber + secondNumber}</p>
      <ul>{colors.map((color, index) => <li key={index}>Колір {index + 1}: {color}</li>)}</ul>
    </>
  )
}

export default App;
