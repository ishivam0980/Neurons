import './App.css';

import {
	  BrowserRouter as Router,
	  Routes,
	  Route,
	  Navigate
} from "react-router-dom";

import Home from './components/Pages/Home';

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route exact path="/" element={<Home />} />         
        </Routes>
      </Router>
    </>
  );
}

export default App;
