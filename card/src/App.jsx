import { useState } from "react";
import users from "./data/users";
import ProfileCard from "./component/Profilecard";
import "./index.css";

export default function App() {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <div className="wrapper">
      <h1>USER PROFILES</h1>

      <div
        className="cards"
        onWheel={(e) => {
          e.currentTarget.scrollLeft += e.deltaY;
        }}
      >
        {users.map((user, index) => {
          let state = "normal";
          if (index === activeIndex) state = "active";
          if (index < activeIndex) state = "passed";

          return (
            <div
              key={user.id}
              onClick={() => setActiveIndex(index)}
            >
              <ProfileCard user={user} state={state} />
            </div>
          );
        })}
      </div>
    </div>
  );
}