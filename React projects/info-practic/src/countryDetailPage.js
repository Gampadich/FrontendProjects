import { Link } from "react-router-dom"
import './styles/detail.css'

export default function DetailPage(props){
    return (
        <div>
            <Link to="/info-practic/">
                <button className="back-button">Back to home page</button>
            </Link>
            <h1>Hello, this is the {props.country.name} page</h1>
            <h1>Article made by {props.country.by}</h1>
            <h2>{props.country.firstDay}</h2>
            <img src={props.country.image1} alt={props.country.name} className="country-image"></img>
            <div className="long-text-container">
                <pre className="trip-description">{props.country.firstDayDescription}</pre>
            </div>
            <hr></hr>
            <h2>{props.country.secondDay}</h2>
            <img src={props.country.image2} alt={props.country.name} className="country-image"></img>
            <div className="long-text-container">
                <pre className="trip-description">{props.country.secondDayDescription}</pre>
            </div>
            <hr></hr>
            <h2>{props.country.thirdDay}</h2>
            <img src={props.country.image3} alt={props.country.name} className="country-image"></img>
            <div className="long-text-container">
                <pre className="trip-description">{props.country.thirdDayDescription}</pre>
            </div>
            <hr></hr>
            <h2>{props.country.fourthDay}</h2>
            <img src={props.country.image4} alt={props.country.name} className="country-image"></img>
            <div className="long-text-container">
                <pre className="trip-description">{props.country.fourthDayDayDescription}</pre>
            </div>
            <hr></hr>
            <h2>{props.country.fifthDay}</h2>
            <img src={props.country.image5} alt={props.country.name} className="country-image"></img>
            <div className="long-text-container">
                <pre className="trip-description">{props.country.fifthDayDayDescription}</pre>
            </div>
            <hr></hr>
            <h2>{props.country.sixthDay}</h2>
            <img src={props.country.image6} alt={props.country.name} className="country-image"></img>
            <div className="long-text-container">
                <pre className="trip-description">{props.country.sixthDayDayDescription}</pre>
            </div>
            <hr></hr>
            <h2>Total Price</h2>
            <div className="sumContainer">
                <p className="sum">First day price: {props.country.first}</p>
                <p className="sum">Second day price: {props.country.second}</p>
                <p className="sum">Third day price: {props.country.third}</p>
                <p className="sum">Fourth day price: {props.country.fourth}</p>
                <p className="sum">Fifth day price: {props.country.fifth}</p>
                <p className="sum">Sixth day price: {props.country.sixth}</p>
                <p className="sumDays">Total price: {props.country.sum}</p>
            </div>
        </div>
    )
}