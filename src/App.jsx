import "./App.css";
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import EmployeeList from "./pages/EmployeeList";
import CreateEmployee from "./pages/CreateEmployee";

function App() {
  return (
    <BrowserRouter>
   <div className="App">
      <Routes>
        <Route path="/" element={<EmployeeList/>}/>
        <Route path="/createEmployee" element={<CreateEmployee/>}/>
      </Routes>
   </div>
    </BrowserRouter>
  );
}

export default App;
