// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function rateItineraries(req, res) {
  const userInput = req.headers.authorization || "";
  const data = Buffer.from(userInput, "base64").toString();
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  const currencyParam = String(req.query.currency ?? "eur");
  res.cookie("__Host-currency", currencyParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

const router = express.Router();
router.post("/rate", (req, res, next) => rateItineraries(req, res).catch(next));
module.exports = router;
