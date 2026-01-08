import './App.css';
import Header from './My-Components/Header';
import Todo from './My-Components/Todo';

import Todos from './My-Components/Todos';

import Footer from './My-Components/Footer'
 
function App() {
  return (
    <div className="App">
      <Header/>
      <Todo/>
      <Todos/>
      <Footer/>
    </div>
  );
}

export default App;
