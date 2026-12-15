// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function transferItineraries(req, res) {
  const userInput = req.query.id || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { transferItineraries };
