import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="flex justify-between items-center border-b-2 border-blue-800 text-blue-800 py-6">
      <div className="font-bold text-5xl italic">Chat App</div>
      <div className="text-xl">
        <ul className="flex gap-6 items-center font-semibold">
          <li>
            <Link to={"/"}>Home</Link>
          </li>
          <li>
            <Link>Contact</Link>
          </li>
          <li>
            <Link>About</Link>
          </li>
          <Link to={"/login"}>
            <li className=" border-2 border-blue-800 py-2 px-6 rounded-md text-center">
              Login
            </li>
          </Link>
          <Link to={"/signup"}>
            <li className=" border-2 border-blue-800 py-2 px-6 rounded-md text-center">
              Signup
            </li>
          </Link>
        </ul>
      </div>
    </div>
  );
};

export default Header;
