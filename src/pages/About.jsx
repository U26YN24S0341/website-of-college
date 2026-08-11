import { Link } from "react-router-dom";


export default function About() {
  return (
    <div>
      <h1 className="h1">About Us</h1>

      <p className="p">As soon as India became Independent, a different kind of revolution began to spread across the country. The goal of this revolution was to make India a progressive nation. Many philanthropists and socially-oriented organizations believed that only education would take India forward. BLDEA was at the forefront of this revolution in North Karnataka, especially the Mumbai-Karnataka region. In the undivided Bijapur, the historic town of Jamkhandi did not have any higher educational institution in the 1950s. Jamkhandi had a rich legacy. It was the capital of Jamkhandi state, one of the Maratha princely states and ruled by the Patwardhan dynasty.</p>

      <Link to="/">
        <button className="bu"> Home</button>
      </Link>

      <Link to="/contact">
        <button className="bu1"> Contact</button>
      </Link>
    </div>
  );
}