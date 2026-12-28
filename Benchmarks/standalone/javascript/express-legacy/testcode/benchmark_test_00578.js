// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function rankBookings(req, res) {
  const userInput = req.params.id || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  res.send(page);
}

const router = express.Router();
router.post("/rank/:id", (req, res, next) => rankBookings(req, res).catch(next));
module.exports = router;
