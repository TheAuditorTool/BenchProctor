// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function updateVehicles(req, res) {
  const userInput = req.headers.authorization || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const { serialize } = require("cookie");
  res.append(
    "Set-Cookie",
    serialize("session", String(data), { path: "/", httpOnly: true, sameSite: "strict" }),
  );
  res.json({ done: true });
}

const router = express.Router();
router.post("/update", (req, res, next) => updateVehicles(req, res).catch(next));
module.exports = router;
