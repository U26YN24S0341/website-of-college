import { Link } from "react-router-dom";

export default function Contact() {
  return (
    <div>
      <h1 className="h1">Contact Us</h1>

      <p className="p">EmailId:bldeajkd@yahoo.in</p>
      <p className="p">Contact:Office: 08353-220003

Principal: 220183</p>
    <div >
      <Link to="/">
        <button className="bu"> Home</button>
      </Link>

      <Link to="/about">
        <button className="bu2"> About</button>
      </Link>
    </div>
    </div>
  );
}