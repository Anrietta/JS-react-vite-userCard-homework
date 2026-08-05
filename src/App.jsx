import './App.css'
import cardAvatar from '../src/assets/components/UserCard/Emma_Watson_Card_Avatar.jpg'
import UserCard from '../src/assets/components/UserCard/index.jsx'

function App() {
  
  const userData = {
    firstName : "Emma",
    lastName : "Watson",
    nickName : "@EmWatson",
    gender: "female",
    avatarImg: cardAvatar,
    socialMedia : {
      tweets : 1337,
      following : 561,
      followers: 718
    }
  }

  return (
      <UserCard userData = {userData}/>
  )
}

export default App
