fetch("./profile.json")
  .then(response => response.json())
  .then(data => {

    // nimi
    document.getElementById("name").textContent =
      data.name.toUpperCase();

    // kontaktid
    document.getElementById("contact").textContent =
      `${data.phone} | ${data.location} | ${data.email} | ${data.birthdate}`;

  })
  .catch(error => {
    console.error("JSON faili laadimine ebaõnnestus:", error);
  });