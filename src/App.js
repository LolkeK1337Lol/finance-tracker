import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from 'react-router-dom';
import Home from './pages/Home';
import Categories from './pages/Categories';

export default function App() {
  return ( <
    BrowserRouter >
    <
    header >
    <
    h2 > Finance Tracker < /h2> <
    nav >
    <
    Link to = "/" > Home < /Link> <
    Link to = "/categories" > Categories < /Link> < /
    nav > <
    /header>

    <
    Routes >
    <
    Route path = "/"
    element = {
      <
      Home / >
    }
    /> <
    Route path = "/categories"
    element = {
      <
      Categories / >
    }
    /> < /
    Routes > <
    /BrowserRouter>
  );
}