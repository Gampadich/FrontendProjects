import "../src/styles/boxStyle.css"

export default function CountryBox(props) {
    return (
    <div className="country-section" key={props.country.id}>
        <h1 className="country-title">{props.country.name}</h1>
        <div className="content-layout">
            <div>
                <p className="text-info">{props.country.description}</p>
                <p className="country-rate">Rate: {props.country.rate}</p>
            </div>
            <div className="visual-assets">
                <img className="country-flag" src={props.country.icon} alt={props.country.name}></img>
                <iframe
                className="map-container"
                title={props.country.name}
                src={props.country.map}
                allowFullScreen = ""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>
        </div>
    </div>
    );
}