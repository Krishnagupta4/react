import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Home } from './components/pages/Home'
import Header from './components/common/header'

let root=document.getElementById("root")
createRoot(root).render(
  //html code
  // ae error dega esliye endono ki eak body bnani padegi o body div ho saktai ae koi vi tag jo dono o rakh lai
  <div>
  <Header/>
<Home/>
</div>  
  // <App />
  // agar hm html code ki jagah app dal dengai tab vi chlega,koi eai eak tarah ka hai component
  // because sabse pahle file run hoti hai index.html esko data denai ka kam main.jsx karta hai main.jsx kai jo data dai raha hai o hai app actual mai app and mai.jsx eai vi eak component hai app apna data main ko deta hai and main apna data index. ko deta hai kikoi app hi jo data deta hai, kiyoki app hmre component bana hua hai eahi call ho raha hai, app eak tarah ka example hai jo react lata hai and ae jab ae connect hot hai to upar import hota hai hm esko hata kar apna component banegai
  // component hamre design kai reusable tukare hotai hai, and component jab vi banta uska first letter capital hota hai
  //component banaeai kai 2 tarika hota hai eak hota hai functional and 2nd hota hai class component and hm functional component bana kar kam kartai hai
//   <div>
// <h1>this is a first component</h1>
// <p>welcome</p>
//   </div>
)

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )

//createRoot(root).render - esko data denai ka kam main.jsx karta hai

// jo main .jsx hai o apnai data index.html tak pahucha rahi hai
//create root hmra react-dom client ka function hai  esko div di jati jiskai uper hm data render karna hota hai

// createRoot ko chehiye eak div jiskai andar data render karna hai ae render function hai ae react ka hi eak function hai jiska kam hai agar koi vi html ka code likhenagi to o root vale render kai andar chal jayega
//eak problem ata hai h1 kai bad p mai kuch likhe to o error kargai to eskai liye parent bana kar kam karngai to error nhi aye gi div bana kar 


// ae id kai throgh data pahuchnai ka kam kar rahi hai jo hmnai html mai root id liya hai 
