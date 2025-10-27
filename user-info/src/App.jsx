import UserInfo from './Components/UserInfo.jsx'


function App() {

  return (
  <div>
    <UserInfo name="Mehrsa" city="Karaj" age={19}/>
    <UserInfo name="Tara" city="Shiraz" age={26} />
    <UserInfo name="Raha" city="Hamedan" age={10}/>
  </div>
  )
}

export default App ; 
