// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function reconcileDiscounts(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((caption) => caption.length > 0)[0] ?? "";
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  if (profile && profile.address && typeof profile.address.city === "string") {
    const city = profile.address.city.toUpperCase();
    res.json({ city }); return;
  } else { res.status(422).json({ error: "address missing" }); return; }
}

const router = express.Router();
router.post("/reconcile", reconcileDiscounts);
module.exports = router;
