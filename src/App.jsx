
import { Suspense } from 'react'
import './App.css'
import Banner from './Components/Banner/Banner'
import CustomerTickets from './Components/CustomerTickets/CustomerTickets'
import Footer from './Components/Footer/Footer'
import Navbar from './Components/Navbar/Navbar'
  import { ToastContainer, toast } from 'react-toastify';

// Fetching Data
const fetchTickets = async () =>{
    const res = await fetch("/CostomerTickets.json")
    return res.json();
}

function App() {

  const ticketPromise = fetchTickets();
  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
      <Suspense fallback={<span className="loading loading-spinner text-warning "></span>}>
        <CustomerTickets ticketPromise={ticketPromise}></CustomerTickets>
      </Suspense>
      <Footer></Footer>
      <ToastContainer/>
    </>
  )
}

export default App
