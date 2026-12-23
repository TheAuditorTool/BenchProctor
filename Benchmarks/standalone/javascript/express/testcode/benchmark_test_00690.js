// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function planAllocations(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const userInput = joi.string().validate(requestValue).value;
  const panel = String(req.query.scale ?? "1.5");
  const noteExtent = parseFloat(String(panel));
  res.set("X-Scale", String(noteExtent));
  const data = String(userInput).split(",").map((column) => column.trim()).join(",");
  req.session.data = String(data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/plan", planAllocations);
module.exports = router;
