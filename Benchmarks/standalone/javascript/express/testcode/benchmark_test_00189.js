// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const express = require("express");

async function rescheduleEvents(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = userInput != null ? userInput : '';
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/reschedule/:id", rescheduleEvents);
module.exports = router;
