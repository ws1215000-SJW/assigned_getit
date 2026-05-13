import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { FriendCard } from './components/FriendCard'

// App.jsx

function App() {
  const title = "FriendCard"
  return (
    <div>
      <h1>{title}</h1>
			<FriendCard name="신연우" mbti="INFP" hobby = "게임하기" />
			<FriendCard name="박지연" mbti ="INTP" hobby = "음악 듣기"/>
			<FriendCard name="우경빈" mbti="ISTJ" hobby = "독서하기"/>
    </div>
  );
}

export default App;