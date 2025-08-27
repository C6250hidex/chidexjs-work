import ProductItems from "./component/product-items";

const dummyProductData = ['product 1', 'product 2', 'product 3'];
function ProductList({name,city}){
    return(
        <div>
            <h1>Ecommerece project</h1>
            <h2>my name is {name}, i am from {city} state</h2>
            {/* <ProductItems/> */}
            <ul>
                {dummyProductData.map((Items, index) => (<li key={index}>{Items}</li>)
            )}
            </ul>
        </div>
    );
}
export default ProductList;