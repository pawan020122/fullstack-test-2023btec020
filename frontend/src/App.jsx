import Form from "./components/Form";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Home from "./components/Extrasection";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero/>
      <Home />
      <Form />
      <Footer />
      <ToastContainer />
    </div>
  );
}

export default App;
