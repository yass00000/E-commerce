import './App.css';
import {Routes,Route} from "react-router-dom" 
import Navba from './Components/Navba';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import Landing from './pages/Landing';
function App() {
  return (
    <div className="App">
<Navba/>
<Routes>
  <Route path='/' element={<Landing/>}/>
  <Route path='/product' element={<Home/>}/>
  <Route path='/register' element={<Register/>}/>
  <Route path='/login' element={<Login/>}/>
</Routes>
    </div>
  );
}

export default App;
