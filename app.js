const destinationInfo = {
  name: "مقصد آزمایشی پیکسلینو",
  latitude: 35.699700,
  longitude: 51.338000
};

const latitude = destinationInfo.latitude;
const longitude = destinationInfo.longitude;

const coordinates = latitude + "," + longitude;

document.getElementById("destinationName").textContent =
  destinationInfo.name;

document.getElementById("destinationCoords").textContent =
  latitude.toFixed(6) + ", " + longitude.toFixed(6);
  
const googleButton = document.getElementById("google");

googleButton.addEventListener("click", function () {
  const destination = encodeURIComponent(coordinates);

  const url =
    "https://www.google.com/maps/dir/?api=1&destination=" +
    destination;

  window.open(url, "_blank", "noopener,noreferrer");
});

const wazeButton = document.getElementById("waze");

wazeButton.addEventListener("click", function () {
  const destination = encodeURIComponent(coordinates);

  const url =
    "https://waze.com/ul?ll=" +
    destination +
    "&navigate=yes";

  window.open(url, "_blank", "noopener,noreferrer");
});

const neshanButton = document.getElementById("neshan");

neshanButton.addEventListener("click", function () {
  const url =
    "https://nshn.ir/?lat=" +
    latitude +
    "&lng=" +
    longitude;

  window.open(url, "_blank", "noopener,noreferrer");
});

const baladButton = document.getElementById("balad");

baladButton.addEventListener("click", function () {
  const url =
    "https://balad.ir/location?latitude=" +
    latitude +
    "&longitude=" +
    longitude +
    "&zoom=16.5";

  window.open(url, "_blank", "noopener,noreferrer");
});

const copyButton = document.getElementById("copyCoords");
const copyStatus = document.getElementById("copyStatus");

copyButton.addEventListener("click", async function () {
  copyStatus.textContent = "";

  try {
    const text =
      latitude.toFixed(6) + ", " + longitude.toFixed(6);

    await navigator.clipboard.writeText(text);

    copyStatus.textContent = "مختصات کپی شد.";
  } catch {
    copyStatus.textContent =
      "کپی خودکار انجام نشد؛ مختصات را از صفحه انتخاب و کپی کنید.";
  }
});