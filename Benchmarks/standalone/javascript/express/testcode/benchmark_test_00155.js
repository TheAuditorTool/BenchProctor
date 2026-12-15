// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function splitInvoices(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const { stringifySetCookie } = require("cookie");
  res.append(
    "Set-Cookie",
    stringifySetCookie({ name: "session", value: String(data), path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ done: true });
}

const router = express.Router();
router.post("/split", splitInvoices);
module.exports = router;
