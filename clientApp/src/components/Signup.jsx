import { useState } from "react";
import { Link } from "react-router-dom";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    setError("");

    const loginData = { username, password, email, firstName, lastName, phone };

    console.log(JSON.stringify(loginData));

    try {
      const response = await fetch("http://localhost:8080/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      });
      console.log("fetching", response);

      const data = response.json();
      if (response.ok) {
        setSuccess(true);
        console.log("signup successful", data);
      } else {
        setSuccess(false);
        setError(data.message || "signup Failed!!!");
      }
    } catch (error) {
      setError("signup failed");
      setSuccess(false);
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="border border-blue-800 gap-2 p-4 flex flex-col justify-center items-center rounded-lg">
      <div className="text-3xl font-bold text-blue-800">Signup Page</div>
      <div>
        <form
          className="flex flex-col gap-4 p-8 justify-center items-center"
          action=""
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            name="firstname"
            placeholder="First Name..."
            value={firstName}
            onChange={(e) => {
              setFirstName(e.target.value);
            }}
            className="bg-transparent border-b-[1px] border-blue-800 text-blue-800 placeholder-blue-500 opacity-65 focus:opacity-100 p-2 rounded-md"
          />
          <input
            type="text"
            name="lastname"
            placeholder="Last Name..."
            value={lastName}
            onChange={(e) => {
              setLastName(e.target.value);
            }}
            className="bg-transparent border-b-[1px] border-blue-800 text-blue-800 placeholder-blue-500 opacity-65 focus:opacity-100 p-2 rounded-md"
          />
          <input
            type="email"
            name="email"
            placeholder="Email..."
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            className="bg-transparent border-b-[1px] border-blue-800 text-blue-800 placeholder-blue-500 opacity-65 focus:opacity-100 p-2 rounded-md"
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone..."
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
            }}
            className="bg-transparent border-b-[1px] border-blue-800 text-blue-800 placeholder-blue-500 opacity-65 focus:opacity-100 p-2 rounded-md"
          />
          <input
            type="text"
            name="username"
            placeholder="Username..."
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
            }}
            className="bg-transparent border-b-[1px] border-blue-800 text-blue-800 placeholder-blue-500 opacity-65 focus:opacity-100 p-2 rounded-md"
          />
          <input
            type="password"
            name="password"
            placeholder="Password..."
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            className="bg-transparent border-b-[1px] border-blue-800 text-blue-800 placeholder-blue-500 opacity-65 focus:opacity-100 p-2 rounded-md"
          />
          <button
            type="submit"
            className="w-20 p-1 rounded-lg bg-blue-800 text-blue-200"
            disabled={isLoading}
          >
            {isLoading ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
      {error && <p>{error}</p>}
      {success && <p>Account created Successfully!</p>}
      <p className="text-blue-600">Already have an account?</p>
      <p>
        {" "}
        <Link to={"/login"} className="text-blue-800 font-bold underline">
          Login!
        </Link>
      </p>
    </div>
  );
};

export default Signup;
