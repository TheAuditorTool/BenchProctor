// SPDX-License-Identifier: Apache-2.0
const jsonwebtoken = require("jsonwebtoken");
const express = require("express");

async function showBookings(req, res) {
  const userInput = req.headers.host || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}

const router = express.Router();
router.post("/show", showBookings);
module.exports = router;
