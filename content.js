
/* ==========================================
   THE LAST TRANSMISSION
   Member 3 - Story and URL Management
   ========================================== */

window.TRANSMISSION_DATA = {

  default: {
    title: "UNKNOWN FREQUENCY",
    message: "This address has disappeared from the signal map. Somewhere in the static, a voice is still waiting.",
    fragment: "Can anyone hear me? The station is still transmitting...",
    finalTransmission: "You found the signal. If you can hear this, please remember that we were here.",
    operatorLog: "02:17 AM — The harbour lights have vanished. I am the last operator left at this station. If someone finds this recording, tell them the lighthouse was never empty."
  },

  weatherMoon: {
    title: "LUNAR WEATHER REPORT",
    message: "Moon visibility: Uncertain. Atmospheric interference detected above the silent harbour.",
    fragment: "The moon is unusually bright tonight. Something is reflecting its light from beneath the water.",
    finalTransmission: "This is the night operator. The lunar forecast was never the problem. Something was answering our signal from the other side.",
    operatorLog: "02:17 AM — I received a transmission from the lighthouse. It contained tomorrow's weather report. But tomorrow never came."
  },

  harbour: {
    title: "THE LAST HARBOUR LOG",
    message: "Harbour status: Missing. Last recorded vessel: The Evelyn.",
    fragment: "The Evelyn departed at midnight. No return signal was ever received.",
    finalTransmission: "The Evelyn was not lost at sea. I saw her lights beneath the lighthouse, moving where no ship could sail.",
    operatorLog: "02:17 AM — The ship's name was Evelyn. I heard its horn tonight. The harbour has been gone for eleven years."
  },

  station: {
    title: "NIGHT OPERATOR'S LOG",
    message: "Station status: Off air. One recording remains.",
    fragment: "I have stayed at this station longer than I should have. Every night, the same frequency calls my name.",
    finalTransmission: "If you are hearing this, the station has finally found another listener. Please do not follow the signal into the sea.",
    operatorLog: "02:17 AM — Final entry. I am switching off the transmitter. Someone is standing outside the station. They have my voice."
  }

};


/* ==========================================
   URL MATCHING
   ========================================== */

window.getTransmissionForPath = function(pathname) {

  let path;

  try {
    path = decodeURIComponent(pathname).toLowerCase();
  } catch (error) {
    return window.TRANSMISSION_DATA.default;
  }

  // Remove trailing slashes
  path = path.replace(/\/+$/, "") || "/";

  const routes = {
    "/weather/moon": "weatherMoon",
    "/harbour/report": "harbour",
    "/station/log": "station"
  };

  const selectedStory = routes[path];

  return selectedStory
    ? window.TRANSMISSION_DATA[selectedStory]
    : window.TRANSMISSION_DATA.default;

};
