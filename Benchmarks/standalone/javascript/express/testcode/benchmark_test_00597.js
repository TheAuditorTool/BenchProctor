// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function scheduleVendors(req, res) {
  const requestValue = req.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  res.cookie("__Host-session", userInput, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

const router = express.Router();
router.post("/schedule", scheduleVendors);
module.exports = router;
