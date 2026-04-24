const axios = require("axios");

const PLESK_URL = "https://webserver.klan1.net:8443/";
const PLESK_API_KEY = "9047309d-8c7b-4e3e-7753-3e7fff4f1f0c";

async function test() {
  try {
    console.log("Testing /api/v2/domains...");
    const response = await axios.get(`${PLESK_URL}api/v2/domains`, {
      headers: {
        "X-API-Key": PLESK_API_KEY,
        "Accept": "application/json",
      },
    });
    console.log("Success!", response.data);
  } catch (error) {
    console.error("Error:", error.response ? error.response.status : error.message);
    if (error.response && error.response.data) {
      console.error("Data:", error.response.data);
    }
  }
}

test();
