// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function approveAppointments(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  await fetch(String(data), { redirect: "manual" });
  res.json({ done: true });
}

const router = express.Router();
router.post("/approve", (req, res, next) => approveAppointments(req, res).catch(next));
module.exports = router;
