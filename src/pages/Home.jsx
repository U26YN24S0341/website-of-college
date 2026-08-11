import { Link } from "react-router-dom";


export default function Home() {
  return (
    <div>
      <h1>Home Page</h1>
  
      <p className="p">Name:BLDEA BHS ATRS AND SCIENCE TGP COLLEGE JAMKHANDI</p>
      <p className="p">Started Year:1963</p>
      <p className="p">Location:Jamkhandi</p>
     
    <div  >
      <Link to="/about">
        <button  className="b1"> About</button>
      </Link>

      <Link to="/contact">
        <button className="b2" > Contact</button>
      </Link>
      </div>
    </div>
  );
}