//common hm jo chije bar-2 use hogi o bnaye gai for exap. header, footer etc 
//jo vi hm file ka name rakhengi o component ka name kahega , file kai name sai component nhi banta , jo vi eskai andar function ka name banaye gai ohi componetn khalega and eak file mai hm multiple component bana saktai hai esko hm export karkai import karkai use kartai hai esai 

//css call
import "./Home.css"
function Home() {
    //es function ki defi. return keyword kai vich mai rakhi jati hai
    return(
        //Html code
        <div className="main">
<h1>Home page comp</h1>
<p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus, ad quaerat placeat laudantium eos ex? Quibusdam veniam debitis ea iure sapiente a, saepe, eius expedita modi vitae numquam temporibus laborum?</p>
        </div>
    )
}
//export honai kai bad component call hota hai, agar hm default use kartai hai to hm dusra component nhi bana payengai and agar named comp. use kiya to multiple bna saktai hai

// export default Home

export {Home}