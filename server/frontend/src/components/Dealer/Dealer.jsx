import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Header from "../Header/Header";
import positive_icon from "../assets/positive.png";
import neutral_icon from "../assets/neutral.png";
import negative_icon from "../assets/negative.png";
import review_icon from "../assets/reviewbutton.png";

const Dealer = () => {
  const [dealer, setDealer] = useState({});
  const [reviews, setReviews] = useState([]);
  const [unreviewed, setUnreviewed] = useState(false);
  const params = useParams();
  const id = params.id;
  const loggedIn = sessionStorage.getItem("username") != null;

  useEffect(() => {
    const load = async () => {
      const dres = await fetch(window.location.origin + "/djangoapp/dealer/" + id);
      const djson = await dres.json();
      if (djson.status === 200) {
        const d = Array.from(djson.dealer);
        if (d.length > 0) setDealer(d[0]);
      }
      const rres = await fetch(window.location.origin + "/djangoapp/reviews/dealer/" + id);
      const rjson = await rres.json();
      if (rjson.status === 200) {
        if (rjson.reviews.length > 0) setReviews(rjson.reviews);
        else setUnreviewed(true);
      }
    };
    load();
  }, [id]);

  const senti_icon = (sentiment) =>
    sentiment === "positive" ? positive_icon : sentiment === "negative" ? negative_icon : neutral_icon;

  return (
    <div style={{ margin: "20px" }}>
      <Header />
      <div style={{ margin: "20px" }}>
        <h1 style={{ color: "grey" }}>
          {dealer.full_name}
          {loggedIn ? (
            <a href={"/postreview/" + id}><img src={review_icon} style={{ width: "10%", marginLeft: "10px", marginTop: "10px" }} alt="Post Review" /></a>
          ) : null}
        </h1>
        <h4 style={{ color: "grey" }}>{dealer.city}, {dealer.address}, Zip - {dealer.zip}, {dealer.state}</h4>
      </div>
      <div className="reviews_panel">
        {reviews.length === 0 && unreviewed === false ? (
          <text>Loading Reviews....</text>
        ) : unreviewed === true ? (
          <div>No reviews yet!</div>
        ) : (
          reviews.map((review, i) => (
            <div className="review_panel" key={i} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px", borderRadius: "6px" }}>
              <img src={senti_icon(review.sentiment)} className="emotion_icon" alt="Sentiment" style={{ width: "40px" }} />
              <div className="review">{review.review}</div>
              <div className="reviewer">{review.name} {review.car_make} {review.car_model} {review.car_year}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dealer;
