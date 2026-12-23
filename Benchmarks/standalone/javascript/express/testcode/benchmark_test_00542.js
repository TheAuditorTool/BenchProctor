// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function reserveDiscounts(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  const languageParam = String(req.query.language ?? "en");
  res.cookie("language", languageParam, { secure: true, httpOnly: true, sameSite: "strict" });
  const tidyExtent = (listing) => String(listing).trim();
  const data = tidyExtent(userInput);
  res.cookie("__Secure-session", data, { secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

const router = express.Router();
router.post("/reserve", reserveDiscounts);
module.exports = router;
