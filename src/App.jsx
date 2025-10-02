import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserList from "./components/pages/UserList";
import UserDetails from "./components/pages/UserDetails";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/users/:id" element={<UserDetails />} />
      </Routes>
    </Router>
  );
}

export default App;