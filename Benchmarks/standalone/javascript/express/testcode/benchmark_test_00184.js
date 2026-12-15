// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function duplicateTrips(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  let profile;
  try { profile = JSON.parse(String(userInput)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  const city = profile.address.city.toUpperCase();
  res.json({ city }); return;
}

const router = express.Router();
router.post("/duplicate", duplicateTrips);
module.exports = router;
