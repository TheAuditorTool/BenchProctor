// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function splitReservations(req, res) {
  const userInput = req.headers.host || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  res.writeHead(200, { "Set-Cookie": "token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

const router = express.Router();
router.post("/split", (req, res, next) => splitReservations(req, res).catch(next));
module.exports = router;
