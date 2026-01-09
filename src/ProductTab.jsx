import Product from "./Product.jsx";
function ProductTab(){
    // let options=[<li>"high tech"</li>,<li>"durable"</li>,<li>"fast"</li>];
    //let options=["hightech","durable","fast"];
    
    let styles={
        display:"flex",
        flexWrap:"wrap",
        justifyContent:"center",
        alignItems:"center",
    };
    return(
        <div style={styles}>
            <Product title="pencil" idx={0}/>
            <Product title="Pen" idx={1}/>
            <Product title="Sharpner" idx={2}/>
            <Product title="Eraser" idx={3}/>
        </div>   
     );
}

    export default ProductTab;