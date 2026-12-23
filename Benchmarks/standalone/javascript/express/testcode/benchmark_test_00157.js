// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");

async function publishFleets(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const fingerprint = zlib.crc32(String(userInput)).toString(16);
  res.json({ fingerprint }); return;
}

module.exports = (app) => {
  app.route("/fleets/publish").post(publishFleets);
};
