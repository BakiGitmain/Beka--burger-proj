import React from "react";
import axios from "axios";
import Header from "./components/header";
function App() {
    const [message, setMessage] = React.useState("");
    const handleGet = async () => {
      const response = await axios.get("http://localhost:3000/api");
      setMessage(response.data.message);
    };


  return (

    <div>
      <Header />

    </div>
  );
}

export default App;