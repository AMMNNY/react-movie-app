import '../src/css/App.css'
import NavBar from "./coponents/NavBar"
import Favorite from "./pages/Favorite"
import Home from "./pages/Home"
import { MovieProvider} from './context/MovieContext'
import { Route,Routes,Link } from 'react-router-dom';
function App() {
  return (
    <MovieProvider className='nav'>
      <NavBar />
    <div className="App">
      <main className='main-content'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/favorites' element={<Favorite />}/>
        </Routes>
      </main>
      </div>
    </MovieProvider>
  );
}

export default App;
