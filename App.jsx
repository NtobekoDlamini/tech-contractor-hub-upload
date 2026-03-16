
import React,{useState} from "react"
import MapView from "./MapView.jsx"

export default function App(){

const[view,setView]=useState("home")

return(
<div>

<header>
<img src="https://tobeonit.com/wp-content/uploads/2023/11/cropped-TOBEON-IT-LOGO.png" className="logo"/>
<div>Tech Contractor Hub — TOBEON IT Solutions</div>
</header>

{view==="home" && (

<div className="hero">

<h1>Instant Tech Support — On Demand</h1>

<p>
Tech Contractor Hub connects businesses with trusted IT technicians across South Africa.
Request support instantly and get matched with nearby professionals.
</p>

<div className="grid">

<div className="card">
<h3>Find Technician</h3>
<p>View technicians near your location.</p>
<button className="black" onClick={()=>setView("map")}>Open Map</button>
</div>

<div className="card">
<h3>Technician Signup</h3>
<p>Join the contractor network.</p>
<button className="teal">Register</button>
</div>

<div className="card">
<h3>Job Marketplace</h3>
<p>Browse available IT jobs.</p>
<button className="teal">View Jobs</button>
</div>

<div className="card">
<h3>Admin Dashboard</h3>
<p>Platform analytics overview.</p>
<button className="black">Open Dashboard</button>
</div>

</div>

</div>

)}

{view==="map" && (

<div className="hero">

<h2>Technicians Near You</h2>

<MapView />

<br/>
<button className="black" onClick={()=>setView("home")}>Back</button>

</div>

)}

<footer>

<p>TOBEON IT Solutions</p>
<p>info@tobeonit.com</p>
<p>079 445 4982</p>
<p>Built for South Africa's On-Demand IT Workforce</p>

</footer>

</div>
)
}
