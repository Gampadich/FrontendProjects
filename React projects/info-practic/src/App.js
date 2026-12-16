import CountryBox from "./countryElement";
import { Countries } from "./countries/list";
import DetailPage from "./countryDetailPage";
import "./styles/global.css";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { DetailForCountries } from "./countries/detailList";

export default function App() {
  return (
    <div>
      <h1>Welcome to the country site</h1>
      <h2>Please change the country for journey</h2>
      <BrowserRouter>
        <div>
          <Routes>
            <Route
              path="/info-practic/"
              element={
                <div>
                  <Link to={`/${Countries[0].slug}`} className="self">
                    <CountryBox country={Countries[0]} />
                  </Link>
                  <Link to={`/${Countries[1].slug}`} className="self">
                    <CountryBox country={Countries[1]} />
                  </Link>
                  <Link to={`/${Countries[2].slug}`} className="self">
                    <CountryBox country={Countries[2]} />
                  </Link>
                </div>
              }
            />
            <Route
              path="/germany"
              element={<DetailPage country={DetailForCountries[0]} />}
            />
            <Route
              path="/usa"
              element={<DetailPage country={DetailForCountries[1]} />}
            />
            <Route
              path="/france"
              element={<DetailPage country={DetailForCountries[2]} />}
            />
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
}