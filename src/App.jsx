import Homepage from "./pages/Homepage";
import Workflows from "./pages/Workflows"
import { Routes, Route, BrowserRouter } from "react-router-dom"
import Detail from "./pages/Detail";
import Triggers from "./pages/Triggers";

const App = () => {
  return (
    <BrowserRouter>
       <Routes>
         <Route  >
           <Route path="/" element={<Homepage/>} />
           <Route path="/workflows/:logicAppName" element={<Workflows />} />
           <Route path="/workflow/detail/:logicAppName/:workflowName" element={<Detail />} />
           <Route path="/trigger/:triggeredworkflowname" element={<Triggers />} />
         </Route>
       </Routes>
     </BrowserRouter>
   
  );
};

export default App;
