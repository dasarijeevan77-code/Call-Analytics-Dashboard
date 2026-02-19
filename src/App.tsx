import React, { useEffect, useState } from "react";
import ChartComponent from "./ChartComponent";
import { supabase } from "./supabaseClient";
import "./index.css";

interface DataPoint {
  day: string;
  calls: number;
}

export default function App() {
  const [email, setEmail] = useState("");
  const [isLogged, setIsLogged] = useState(false);
  const [data, setData] = useState<DataPoint[]>([
    { day: "Mon", calls: 10 },
    { day: "Tue", calls: 12 },
    { day: "Wed", calls: 8 },
    { day: "Thu", calls: 15 },
    { day: "Fri", calls: 9 },
  ]);

  // ✅ Debug Supabase connection (runs once)
  useEffect(() => {
    const testConnection = async () => {
      const { data, error } = await supabase
        .from("analytics")
        .select("*");

      console.log("Supabase data:", data);
      console.log("Supabase error:", error);
    };

    testConnection();
  }, []);

  // ✅ Load previous data
  const handleContinue = async () => {
    if (!email) {
      alert("Please enter your email");
      return;
    }

    const { data: existing, error } = await supabase
      .from("analytics")
      .select("*")
      .eq("email", email)
      .single();

    if (error && error.code !== "PGRST116") {
      alert("Error loading data");
      return;
    }

    if (existing) {
      setData(existing.data);
      alert("Loaded your previous values!");
    }

    setIsLogged(true);
  };

  // ✅ Save data
  const handleSave = async () => {
    if (!email) return alert("Email missing!");

    const { data: existing } = await supabase
      .from("analytics")
      .select("*")
      .eq("email", email)
      .single();

    if (existing) {
      const confirmOverwrite = window.confirm(
        "Overwrite your previous data?"
      );
      if (!confirmOverwrite) return;
    }

    const { error } = await supabase
      .from("analytics")
      .upsert({ email, data });

    if (error) {
      alert("Error saving data");
      return;
    }

    alert("Saved successfully!");
  };

  return (
    <div className="app-container">
      <h1 className="title">📞 Call Analytics Dashboard</h1>

      {!isLogged ? (
        <div className="login-box">
          <input
            type="email"
            placeholder="Enter your email to continue"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button onClick={handleContinue}>Continue</button>
        </div>
      ) : (
        <>
          <ChartComponent data={data} />

          <div className="inputs">
            {data.map((d, i) => (
              <div key={i}>
                <label>{d.day}</label>
                <input
                  type="number"
                  value={d.calls}
                  onChange={(e) => {
                    const newData = [...data];
                    newData[i].calls = Number(e.target.value);
                    setData(newData);
                  }}
                />
              </div>
            ))}
          </div>

          <button className="save-btn" onClick={handleSave}>
            💾 Save Data
          </button>
        </>
      )}
    </div>
  );
}
