import './App.css'
import ClassBasicComponent from './components/classBaseComp';
import FunctionalComponentOpen from './components/functionalCompenet';
import ProductList from './components/products';


function App() {
  return (
    <div>
      <h1>chidex is good</h1>
      <p>good boy keep it up</p>
      <ClassBasicComponent/>
      <FunctionalComponentOpen/>
      <ProductList  name="chidi" city="enugu" />
    </div>
  );
}

export default App;
