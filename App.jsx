import { useState } from "react";

function App(){

  const [count, setCount] = useState(0);

  return(

    <div
      className="d-flex flex-column justify-content-center align-items-center vh-100 bg-dark text-white"
    >

      <div className="card p-5 text-center shadow-lg">

        <h1 className="mb-4 text-dark">
          React Counter App
        </h1>

        <h2 className="text-primary mb-4">
          {count}
        </h2>

        <div>

          <button
            className="btn btn-success m-2"
            onClick={()=>setCount(count + 1)}
          >
            Increase
          </button>

          <button
            className="btn btn-danger m-2"
            onClick={()=>setCount(count - 1)}
          >
            Decrease
          </button>

          <button
            className="btn btn-warning m-2"
            onClick={()=>setCount(0)}
          >
            Reset
          </button>

        </div>

      </div>

    </div>
  )
}

export default App;