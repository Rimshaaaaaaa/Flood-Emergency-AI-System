const e = React.createElement;

/* ---------- SEVERITY ---------- */
function getSeverity(category, confidence) {
  if (category === "TRAPPED" && confidence > 70) return "CRITICAL";
  if (confidence > 60) return "HIGH";
  if (confidence > 40) return "MEDIUM";
  return "LOW";
}

/* ---------- NAV BAR ---------- */
function NavBar({ page, setPage }) {
  return e("nav", { className: "nav" }, [
    e("span", { className: "logo", key: "logo" }, "FloodAI"),
    ["dashboard", "map", "resources", "about"].map(p =>
      e("button", {
        key: p,
        className: page === p ? "active" : "",
        onClick: () => setPage(p)
      }, p.toUpperCase())
    )
  ]);
}

/* ---------- DASHBOARD ---------- */
function Dashboard({ setResult }) {
  const [text, setText] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [data, setData] = React.useState(null);
  const [location, setLocation] = React.useState(null);

  function analyze() {
    if (!text.trim()) {
      alert("Please enter an emergency message");
      return;
    }

    setLoading(true);
    fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: text,
        location: location
      })
    })
      .then(r => r.json())
      .then(d => {
        setData(d);
        setResult(d);
        setLoading(false);
      })
      .catch(() => {
        alert("Backend not reachable");
        setLoading(false);
      });
  }

  function getLiveLocation() {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      pos => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        });
      },
      () => alert("Location permission denied")
    );
  }

  return e("div", { className: "page" }, [

    /* INPUT CARD */
    e("div", { className: "card blue", key: "input" }, [
      e("h2", null, "Emergency Message"),
      e("textarea", {
        placeholder: "Enter emergency message (Urdu / English)",
        value: text,
        onChange: ev => setText(ev.target.value)
      }),

      e("button", { onClick: getLiveLocation }, "Share Live Location"),

      location &&
        e("div", { className: "location-box" }, [
          e("strong", null, "Live Location Captured"),
          e("p", null, `Lat: ${location.lat.toFixed(3)} , Lng: ${location.lng.toFixed(3)}`)
        ]),

      e("button", { onClick: analyze, disabled: loading },
        loading ? "Analyzing..." : "Analyze"
      )
    ]),

    /* RESULT CARD */
    data && e("div", { className: "card purple", key: "result" }, [
      e("h3", null, "Analysis Result"),

      (() => {
        const severity = getSeverity(
          data["Predicted Category"],
          data["Confidence"]
        );
        return e("div", { className: "severity " + severity.toLowerCase() },
          "Severity Level: " + severity
        );
      })(),

      e("p", null, "Detected Category: " + data["Predicted Category"]),
      e("p", null, "Confidence: " + data["Confidence"] + "%"),
      e("p", null, "Detected Location: " + data["Detected Location"]),
      e("hr"),
      e("p", { style: { opacity: 0.7 } }, "AI Emergency Guidance:"),
      e("p", null, data["AI Response"])
    ])
  ]);
}

/* ---------- MAP PAGE ---------- */
function MapPage({ result }) {
  React.useEffect(() => {
    const map = L.map("map").setView([30.3753, 69.3451], 5);

    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
    ).addTo(map);

    let lat = 30.3753;
    let lng = 69.3451;
    let label = "Default View";

    if (result && result["Live Location"]) {
      lat = result["Live Location"].lat;
      lng = result["Live Location"].lng;
      label = "Live Emergency Location";
    }

    L.marker([lat, lng]).addTo(map).bindPopup(label).openPopup();

    return () => map.remove();
  }, [result]);

  return e("div", { className: "page" },
    e("div", { id: "map", className: "map-card" })
  );
}

/* ---------- RESOURCES ---------- */
function Resources() {
  return e("div", { className: "page" }, [

    e("div", { className: "card green" }, [
      e("h2", null, "Emergency Flood Tips"),
      e("ul", null, [
        e("li", null, "Move to higher ground immediately"),
        e("li", null, "Avoid walking or driving through flood water"),
        e("li", null, "Turn off electricity and gas if safe"),
        e("li", null, "Keep emergency supplies ready")
      ])
    ]),

    e("div", { className: "card blue" }, [
      e("h3", null, "Emergency Contacts (Pakistan)"),
      e("p", null, "Rescue 1122 — 1122"),
      e("p", null, "PDMA Flood Helpline — 1700"),
      e("p", null, "Police Emergency — 15")
    ])
  ]);
}

/* ---------- ABOUT ---------- */
function About() {
  return e("div", { className: "page" },
    e("div", { className: "card" }, [
      e("h2", null, "About Flood Emergency AI"),
      e("p", null,
        "This system uses Machine Learning and Large Language Models " +
        "to analyze multilingual emergency messages during flood disasters."
      ),
      e("p", null,
        "Designed for government response units, NGOs, and smart city platforms."
      )
    ])
  );
}

/* ---------- APP ---------- */
function App() {
  const [page, setPage] = React.useState("dashboard");
  const [result, setResult] = React.useState(null);

  return e("div", { className: "app" }, [
    e(NavBar, { page, setPage }),
    page === "dashboard" && e(Dashboard, { setResult }),
    page === "map" && e(MapPage, { result }),
    page === "resources" && e(Resources),
    page === "about" && e(About)
  ]);
}

ReactDOM.createRoot(document.getElementById("root"))
  .render(e(App));
