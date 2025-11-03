import reactImg from '../../assets/react-core-concepts.png';
const reactDescriptions = ['Fundamental','Crucial','Core'];
function genRandomInt(max) { return Math.floor(Math.random() * (max+ 1 ))}
import "./Header.css"
//Header component is used within the app component and accepted as additional JSX code. 
// Very modular and interesting way to implement components easily
export function Header(){
    const description = reactDescriptions[genRandomInt(2)];

  return (
  <header>
        <img src={reactImg} alt="Stylized atom" />
        <h1>React Essentials</h1>
        <p>
          {description} React concepts you will need for almost any app you are
          going to build!
        </p>
      </header>
      
    );
}
/*
export function Header(){
    const description = reactDescriptions[genRandomInt(2)];

  return (
  <header>
        <img src={reactImg} alt="Stylized atom" />
        <h1>React Essentials</h1>
        <p>
          {description} React concepts you will need for almost any app you are
          going to build!
        </p>
      </header>
      
    );
}
*/
//Header component is used within the app component and accepted as additional JSX code. Very modular and interesting way to implement components easily
// You typicall use custom jsx components like HTML elemtnts in jsx code, an example of this below is <MyName/> and <Header/>