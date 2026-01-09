function handleClick(event){
    console.log("handle click");
    console.log(event);
}
function printHello(){
    console.log("hello");
}
function printBye(){
    console.log("Bye");
}
export default function Button(){
    return(
        <div>
            <button onClick={printHello}>Click me!</button>
            <p onMouseOver={printBye}>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Id, sequi reprehenderit autem accusantium voluptate necessitatibus hic voluptates fugiat. Nesciunt molestias eos eligendi. Cupiditate obcaecati ex voluptatem in illo nobis eligendi!</p>
            <button onDoubleClick={handleClick}>Double Click me!</button>
        </div>
    );
}