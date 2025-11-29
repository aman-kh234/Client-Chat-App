import { Outlet } from "react-router-dom";
import Header from "./components/Header";

const App = () => {
  return (
    <div className="bg-gradient-to-br from-blue-200 to-purple-200 h-screen p-6 flex flex-col overflow-auto gap-6">
      <Header />
      <div className="flex justify-center items-center grow">
        <Outlet />
      </div>
    </div>
  );
};

export default App;
