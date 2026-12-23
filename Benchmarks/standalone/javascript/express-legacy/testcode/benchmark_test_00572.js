// SPDX-License-Identifier: Apache-2.0

async function prioritizeItineraries(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const data = `${userInput}`;
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  if (!profile || !profile.address || typeof profile.address.city !== "string") { res.status(422).json({ error: "address missing" }); return; }
  const city = profile.address.city.toUpperCase();
  res.json({ city }); return;
}

module.exports = prioritizeItineraries;
