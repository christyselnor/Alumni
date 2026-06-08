import Card from './Components/Card'
import Header from './Components/Header'
import './App.css'

function App() {
  

  return (
    <>
    <Header/>
    <div class="top-bar">
    <input type="text" placeholder="Search jobs"/>

    <button>Search</button>
    <button>Filter</button>
    </div>
    <div className='card-wrapper'>
      <Card Job="Site Engineer" 
      Company="UrbanGrid Engineers" 
      Location="Noida"
      Experience="0-3yrs"
      Postedby="Arun Kumar — HR Manager"
      Available="Yes" />

      <Card Job="Chief Engineer" 
      Company="NextGen Civil Works" 
      Location="Chennai"
      Experience="5-8yrs"
      Postedby="Anjali Menon — Recruitment Lead"
      Available="Yes" />

      <Card Job="Structural Engineer" 
      Company="MetroBuild Engineers" 
      Location="Begaluru"
      Experience="3-5yrs"
      Postedby="Meera Joshi — Technical Hiring Manager"
      Available="Yes" />

      <Card Job="Highway Engineer" 
      Company="Elevate Engineering Services" 
      Location="Delhi"
      Experience="1-3yrs"
      Postedby="Sneha Iyer — Senior Civil Engineer"
      Available="Yes" />
       
      <Card Job="Site Engineer" 
      Company="UrbanGrid Engineers" 
      Location="Noida"
      Experience="0-3yrs"
      Postedby="Arun Kumar — HR Manager"
      Available="Yes" />

      


    </div>

      
    </>
  )
}

export default App
