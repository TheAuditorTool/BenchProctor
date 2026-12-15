// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function submitReservations(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  await fetch(String(data), { redirect: "manual" });
  res.json({ done: true });
}

const router = express.Router();
router.post("/submit", (req, res, next) => submitReservations(req, res).catch(next));
module.exports = router;
