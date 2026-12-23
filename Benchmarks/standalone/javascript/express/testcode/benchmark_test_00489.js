// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");
const express = require("express");

async function rescheduleDevices(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const posting = userInput;
  const data = (posting && posting.length > 0) ? posting : 'default';
  http.get(data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/reschedule", rescheduleDevices);
module.exports = router;
