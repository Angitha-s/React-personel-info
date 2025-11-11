import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  const name = "Alex";
  const age = 20;
  const isStudent = true;
  const favoriteHobbies = ["Reading", "Hiking", "Coding"];
  let hobbiesList = [];
  for (let i = 0; i < favoriteHobbies.length; i++) {
    hobbiesList.push(<li key={i}>{favoriteHobbies[i]}</li>);
  }
  const headingColor = "lightblue";
  const showEnthusiasm = () => {
    document.getElementById("message").innerText =
      "Hello from React! I love my hobbies!";
    document.getElementById("heading").style.backgroundColor = headingColor;
  };

  return (
    <div className="container mt-5 text-center">
      <h1 id="heading" className="p-3 mb-4">
        Personal Information and Hobbies
      </h1>
      <div className="card mx-auto" style={{ maxWidth: "400px" }}>
        <div className="card-body">
          <h5 className="card-title">{name}</h5>
          <p className="card-text">Age: {age}</p>
          <p className="card-text">Student: {isStudent.toString()}</p>
        </div>
      </div>
      <div className="mt-4">
        <h4>My Hobbies (Using For Loop)</h4>
        <ul className="list-group list-group-flush">{hobbiesList}</ul>

        <h4 className="mt-4">My Hobbies (Using map())</h4>
        <ul className="list-group list-group-flush">
          {favoriteHobbies.map((hobby, index) => (
            <li key={index} className="list-group-item">
              {hobby}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-4">
        <button className="btn btn-primary" onClick={showEnthusiasm}>
          Show Enthusiasm
        </button>
        <p id="message" className="mt-3">
          Click the button to see my enthusiasm!
        </p>
      </div>
    </div>
  );
}

export default App;
