mapboxgl.accessToken =
  "pk.eyJ1IjoiamFpbmFheXVzaCIsImEiOiJja296Y2ZzbXYwNTR3MnBtd3V3N2lrcjRzIn0.OfUTxBaMCO3Ug0dF_Zvcjg";

const DEFAULT_CENTER = [-2.24, 53.48];
let mapInstance = null;

function setupMap(center) {
  if (mapInstance) {
    mapInstance.flyTo({ center, zoom: 15 });
    return;
  }

  mapInstance = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v11",
    center,
    zoom: 15,
  });

  const nav = new mapboxgl.NavigationControl();
  mapInstance.addControl(nav, "top-right");

  const directions = new MapboxDirections({
    accessToken: mapboxgl.accessToken,
  });
  mapInstance.addControl(directions, "top-left");
}

function successLocation(position) {
  setupMap([position.coords.longitude, position.coords.latitude]);
}

function errorLocation() {
  setupMap(DEFAULT_CENTER);
}

if ("geolocation" in navigator) {
  navigator.geolocation.getCurrentPosition(successLocation, errorLocation, {
    enableHighAccuracy: true,
    timeout: 8000,
  });
} else {
  errorLocation();
}