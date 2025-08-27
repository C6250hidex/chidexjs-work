function ButttonComponent(){
    return(
        <button>Click</button>
    );
}
function ProductItems(){
    return(
        <div>
            <p>product 1</p>
            <ButttonComponent/>
        </div>
    );
}
export default ProductItems;