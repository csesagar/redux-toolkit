// import { useState } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { decrement, increment, incrementByAmount } from './redux/features/counterSlice'

import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CollectionPage from "./pages/CollectionPage";
import Navbar from "./components/Navbar";
import { ToastContainer } from "react-toastify";

const App = () => {
  //   const dispatch = useDispatch()

  //   const count = useSelector((state) => state.counter.value)

  //   const [num, setNum] = useState(5)

  return (
    // <div>
    //   <h1>{count}</h1>

    //   <button onClick={() => {
    //     dispatch(increment())
    //   }}>
    //     Increment
    //   </button>
    //   <button onClick={() => {
    //     dispatch(decrement())
    //   }}>
    //     Decrement
    //   </button>

    //   <input
    //     value={num}
    //     type="number"
    //     onChange={(e) => {
    //       setNum(e.target.value)
    //     }} />

    //   <button onClick={() => {
    //     dispatch(incrementByAmount(Number(num)))
    //   }}>
    //     Increase by Amount
    //   </button>
    // </div>

    <>
      <div className="min-h-screen text-white w-full bg-gray-950">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collection" element={<CollectionPage />} />
        </Routes>

        <ToastContainer />
      </div>
    </>
  );
};

export default App;
