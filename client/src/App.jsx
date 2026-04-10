import React from "react";
import axios from "axios";
function App() {
    const [message, setMessage] = React.useState("");
    const handleGet = async () => {
      const response = await axios.get("http://localhost:3000/api");
      setMessage(response.data.message);
    };


  return (

    <div>
      <h1>{message}</h1>
      <button onClick={handleGet}>Get Message</button>
    </div>
  );
}

export default App;