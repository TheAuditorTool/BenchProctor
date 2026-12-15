// SPDX-License-Identifier: Apache-2.0

async function listItineraries(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  req.app.locals.announcement = String(userInput);
  res.json({ done: true });
}

module.exports = { listItineraries };
