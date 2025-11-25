import { products } from "../../Data/productData"
import Footer from "../common/Footer"
import { Header } from "../common/Header"
import "./home.css"
function Home(params) {

    let n=10
    let m=20

    let status=true

    let name="krishna"

    let user=["Krishna","anmol","Rahul","sarfraz"]

let allUser=user.map((v,i)=><li>{i+1}{v}</li>)

    //{} eskai andar koi chij wright karn gai o directly browser par print ho jayegi and esmai returm vi likhai kai jarurat nhi hoti buy defalt ae return lata hai
    return(
        <section>
            <Header/>
            <section className="homeSection">
            <ul>
                {allUser}
            </ul>
            {/* //conditional statement */}
<ul>
{
    user.map((value,index)=>{
        return(
            <h3>{index+1} {value}</h3>
        )
    })
}
{/* 2nd method of map , esmai {} nhi lagtai hai to by default array return kar dega and 3rd method hm return uper vi kar saktai hai*/}

{
    user.map((value, index)=><li>{index+1}{value}</li>)
}


</ul>

{name!= '' && <h3> {name} </h3>}

    {status ? <p>Welcome</p> : ''}

    {status && <p>Welcome</p>}

    
            <h1>Our Product {n+m} {"Hello"} </h1>

<div className="productContainer" 
style={{marginBottom:"30px" ,backgroundColor:"skyblue"}}>

{
    products.map((obj,index)=>{
        return(
            <div className="productItems">
                    {/* <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVAA1zuX9UFoAgLaFde-K7vKLjilRWp0wFhQ&s" alt="" /> */}
                    <img src={obj.thumbnail} alt="" />
                    <h3>{obj.title}</h3>
                    <h4>{obj.price}</h4>
                </div>
        )
    })
}


</div>

            <div className="productContainer">
                {/* eska code likhnai kai bajaye hm eak compo. bna lenga */}
                {/* <div className="productItems">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVAA1zuX9UFoAgLaFde-K7vKLjilRWp0wFhQ&s" alt="" />
                    <h3>React js</h3>
                </div> */}
                  <ProductItems/>
                  <ProductItems/>
                  <ProductItems/>
                  <ProductItems/>
                  <ProductItems/>
                  <ProductItems/>
                  <ProductItems/>
                  <ProductItems/>
            </div>
            </section>
            
            <Footer/>
        </section>
    )
}

//img components
function ProductItems(params) {
    return(
        <div className="productItems">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVAA1zuX9UFoAgLaFde-K7vKLjilRWp0wFhQ&s" alt="" />
                    <h3>React js</h3>
                </div>
    );
}
export {Home} 