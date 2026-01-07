fetch("/universal_hub/rotater/rotater.html")
  .then(res => res.text())
  .then(html => {
    document.getElementById("rotater").innerHTML = html;

    const script = document.createElement("script");
    script.src = "/universal_hub/rotater/rotater.js";
    script.onload = () => {
      window.initRotater(); // 🔥 start component
    };
    document.body.appendChild(script);
  });
