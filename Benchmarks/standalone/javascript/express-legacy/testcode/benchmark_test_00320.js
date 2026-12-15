// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function confirmPickups(req, res) {
  const userInput = req.headers.referer || "";
  const data = `${userInput}`;
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  if (!profile || !profile.address || typeof profile.address.city !== "string") { res.status(422).json({ error: "address missing" }); return; }
  const city = profile.address.city.toUpperCase();
  res.json({ city }); return;
}

const router = express.Router();
router.post("/confirm", (req, res, next) => confirmPickups(req, res).catch(next));
module.exports = router;
