// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function reviewExpenses(req, res) {
  const userInput = req.body || "";
  const strip = new Map([["value", String(userInput)]]);
  const data = strip.get("value") ?? "";
  const { stringifySetCookie } = require("cookie");
  res.append(
    "Set-Cookie",
    stringifySetCookie({ name: "__Host-session", value: String(data), path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ done: true });
}

const router = express.Router();
router.post("/review", reviewExpenses);
module.exports = router;
