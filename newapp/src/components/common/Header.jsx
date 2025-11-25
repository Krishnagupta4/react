import "./Header.css"
function Header() {
    let cname="WscubeTech"
    return(
     <header className="header">
        <div className="headerdiv">
            {/* <h1>My App</h1> */}
           
            {/* <h1> <img src="/images/ws-cube-white-logo.svg" alt="" /></h1> */}
           
            <h1>{cname}</h1>    
            {/* curly bracket direct print karta hai */}
            <nav className="navMenu">
                <a href="">Home</a>
                <a href="">About</a>
                <a href="">Contact</a>
            </nav>
        </div>
     </header>

    )
}
export {Header}
//ae components hm kahi vi call kar saktai hai