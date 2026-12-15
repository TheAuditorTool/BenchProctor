// SPDX-License-Identifier: Apache-2.0

const createTrips = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  ctx.body = "<div>" + processed + "</div>";
}

module.exports = { createTrips };
