import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Header from "../Header/Header";

const PostReview = () => {
  const [dealer, setDealer] = useState({});
  const [review, setReview] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [date, setDate] = useState("");
  const [carmodels, setCarmodels] = useState([]);
  const params = useParams();
  const id = params.id;

  useEffect(() => {
    const load = async () => {
      const dres = await fetch(window.location.origin + "/djangoapp/dealer/" + id);
      const djson = await dres.json();
      if (djson.status === 200) {
        const d = Array.from(djson.dealer);
        if (d.length > 0) setDealer(d[0]);
      }
      const cres = await fetch(window.location.origin + "/djangoapp/get_cars");
      const cjson = await cres.json();
      setCarmodels(Array.from(cjson.CarModels));
    };
    load();
  }, [id]);

  const postreview = async () => {
    let name = sessionStorage.getItem("username") || "";
    if (!model || review === "" || date === "" || year === "") {
      alert("All details are mandatory");
      return;
    }
    const model_split = model.split(" ");
    const make_chosen = model_split[0];
    const model_chosen = model_split.slice(1).join(" ");
    const jsoninput = JSON.stringify({
      name: name,
      dealership: id,
      review: review,
      purchase: true,
      purchase_date: date,
      car_make: make_chosen,
      car_model: model_chosen,
      car_year: year,
    });
    const res = await fetch(window.location.origin + "/djangoapp/add_review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: jsoninput,
    });
    const json = await res.json();
    if (json.status === 200) {
      window.location.href = window.location.origin + "/dealer/" + id;
    }
  };

  return (
    <div>
      <Header />
      <div style={{ margin: "5%" }}>
        <h1 style={{ color: "darkblue" }}>{dealer.full_name}</h1>
        <textarea id="review" cols="50" rows="7" placeholder="Write your review" onChange={(e) => setReview(e.target.value)}></textarea>
        <div className="input_field" style={{ marginTop: "10px" }}>
          Purchase Date <input type="date" onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="input_field" style={{ marginTop: "10px" }}>
          Car Make
          <select name="cars" id="cars" onChange={(e) => setModel(e.target.value)} defaultValue="">
            <option value="" disabled hidden>Choose Car Make and Model</option>
            {carmodels.map((carmodel, i) => (
              <option key={i} value={carmodel.CarMake + " " + carmodel.CarModel}>{carmodel.CarMake} {carmodel.CarModel}</option>
            ))}
          </select>
        </div>
        <div className="input_field" style={{ marginTop: "10px" }}>
          Car Year <input type="int" max={2023} min={2015} onChange={(e) => setYear(e.target.value)} />
        </div>
        <div>
          <button className="postreview" style={{ marginTop: "15px" }} onClick={postreview}>Post Review</button>
        </div>
      </div>
    </div>
  );
};

export default PostReview;
