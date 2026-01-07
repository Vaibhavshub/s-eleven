fetch("/Navbar/navbar.html")
  .then(res => res.text())
  .then(html => {
    document.getElementById("navbar").innerHTML = html;

    // Load navbar JS AFTER HTML exists
    const script = document.createElement("script");
    script.src = "/Navbar/navbar.js";
    script.defer = true;
    document.body.appendChild(script);
  });
