import Footer from "./components/Footer"
import Form from "./components/Form"
import Nav from "./components/Nav"
import Pop from "./components/Pop"
import Contextprovider from "./context/Contextprovider"
import "./index.css"
const App = () => {
  return (
    <>
      <Contextprovider>
        <Pop/>
        <Nav />
        <Form />
        <Footer />
      </Contextprovider>
    </>

  )
}
export default App