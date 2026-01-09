import "./Product.css";
import Price from "./Price";
function Product({title,idx}){
    let oldPrices=["20","20","30","10"];
    let newPrices=["40","30","10","20"];
    let decriptions=[["used in exam","pencil"],["used for mock","pen"],["used to sharp","shrpener"],["used to erase","Eraser"]];
//    let isDiscount=price>20000;
//    let styles={backgroundColor:isDiscount?"pink":""};
    return(
        <div className="Product">
            {/* <h3>{title}</h3> */}
            {/* <h5>Price: {price}</h5> */}
            {/* {price > 20000 ? <p> "disconut of 5%" </p> : null} */}
            <h4>{title}</h4>
            <p>{decriptions[idx][0]}</p>
            <p>{decriptions[idx][1]}</p>
            <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]}/>
        </div>
    );
    
}
export default Product;