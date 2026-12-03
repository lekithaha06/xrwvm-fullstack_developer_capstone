import React, { useState, useEffect } from "react";
import Header from "../Header/Header";
import review_icon from "../assets/reviewicon.png";

const Dealers = () => {
  const [dealersList, setDealersList] = useState([]);
  const [allDealers, setAllDealers] = useState([]);
  const [states, setStates] = useState([]);
  const [selected, setSelected] = useState("All");
  const loggedIn = sessionStorage.getItem("username") != null;

  useEffect(() => {
    const load = async () => {
      const res = await fetch(window.location.origin + "/djangoapp/get_dealers");
      const json = await res.json();
      if (json.status === 200) {
        const all = Array.from(json.dealers);
        setAllDealers(all);
        setDealersList(all);
        setStates(Array.from(new Set(all.map((d) => d.state))).sort());
      }
    };
    load();
  }, []);

  const filterDealers = async (state) => {
    setSelected(state);
    if (state === "All") {
      setDealersList(allDealers);
      return;
    }
    const res = await fetch(window.location.origin + "/djangoapp/get_dealers/" + state);
    const json = await res.json();
    if (json.status === 200) {
      setDealersList(Array.from(json.dealers));
    }
  };

  return (
    <div>
      <Header />
      <table className="table" style={{ margin: "20px auto", width: "90%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Dealer Name</th>
            <th>City</th>
            <th>Address</th>
            <th>Zip</th>
            <th>
              <select value={selected} onChange={(e) => filterDealers(e.target.value)}>
                <option value="All">State</option>
                {states.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </th>
            {loggedIn ? <th>Review Dealer</th> : null}
          </tr>
        </thead>
        <tbody>
          {dealersList.map((dealer) => (
            <tr key={dealer.id}>
              <td>{dealer.id}</td>
              <td><a href={"/dealer/" + dealer.id}>{dealer.full_name}</a></td>
              <td>{dealer.city}</td>
              <td>{dealer.address}</td>
              <td>{dealer.zip}</td>
              <td>{dealer.state}</td>
              {loggedIn ? (
                <td><a href={"/postreview/" + dealer.id}><img src={review_icon} className="review_icon" alt="Post Review" style={{ width: "30px" }} /></a></td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dealers;
