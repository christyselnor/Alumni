import './Card.css'
function Card({Job,Company,Location,Experience,Postedby,Available}){
    return(
        <div className="container">
            <div className="card-grid">
                <h2>                  </h2>
                <h3 >Job Title: {Job} </h3>
                <h4>Company Name: {Company} </h4>
                <h4>Location: {Location} </h4>
                <h5>Experience Required: {Experience}</h5>
                <h5>Posted By: {Postedby} </h5>
                <h5>Referral Available: {Available} </h5>
                <button className="apply-btn"> Apply Job </button>
            </div>
        </div>
    )
}
export default Card;