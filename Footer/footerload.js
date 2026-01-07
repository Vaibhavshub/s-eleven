fetch("/Footer/footer.html")
  .then(res => {
    if (!res.ok) throw new Error("Footer not found");
    return res.text();
  })
  .then(html => {
    document.getElementById("footer").innerHTML = html;

    const script = document.createElement("script");
    script.src = "/Footer/footer.js";
    script.defer = true;
    document.body.appendChild(script);
  })
  .catch(err => console.error("Footer load error:", err));
