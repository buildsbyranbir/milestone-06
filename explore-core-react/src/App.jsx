
import './App.css'
import ToDo from './Todo';
function App() {
  return (
    <>
{/* 
      <h1>React Core Concepts</h1>
      <Person></Person>
      <Person></Person>
      <Sports></Sports>
      <Person></Person>
      <Sports></Sports>
      <Student></Student>
      <Developer name="Mozumder" tech="JS"></Developer>
      <Developer name="Rajon" tech="Python"></Developer>
      <Developer name="Rahim"></Developer>
      <Salami event="Roja Eid"></Salami> */}
      <ToDo></ToDo>
    
     
    </>
  )
}


function Person(){
  const age =18;
  const name ='Ranbir'
  return (
    <p>I am a person{age} {name}</p>
  )
}

function Sports(){
  const sportsStyle ={
    color:'orange',
    textAlign:'left'
  }
  return (
    <div>
      <h3>Cricket</h3>
      <ul>
        <li>Banana</li>
        <li>Orange</li>
      </ul>
      <p style={sportsStyle}>Playing and losing</p>
    </div>
  )
}

function Student(){
  return(
    <div className='student'>
      <p>Name:</p>
      <p>Dept:</p>
    </div>
  )
}

function Developer(props){
  console.log(props)
  return(
    <div style={{
      border: '2px solid green',
      borderRadius: '20px'
    }}>
      <h3>Developer:{props.name}</h3>
      <p>Technology:</p>
    </div>
  )
}

function Salami({event, amount = 0}){
  return(
    <div className='student'>
      <p>Salami for:{event}</p>
      <p>Amount:{amount}</p>
    </div>
  )
}
export default App
