import NavBar from "./Components/NavBar";
import Home from "./Components/Home";
import Footer from "./Components/Footer";
import RegisterPage from "./Components/RegisterPage";
import LoginPage from "./Components/LoginPage";
import Cart from "./Components/Cart";
import Pizza from "./Components/Pizza";

function App() {
  return (
    <>
      <div className="flex flex-col min-h-screen bg-gray-100 ">
        <NavBar />
        <main className="flex-1">
          {/* <Home /> */}
          {/* <RegisterPage /> */}
          {/* <LoginPage /> */}
          {/* <Cart /> */}
          <Pizza />
        </main>
        <footer>
          <Footer />
        </footer>
      </div>
    </>
  );
}

export default App;
