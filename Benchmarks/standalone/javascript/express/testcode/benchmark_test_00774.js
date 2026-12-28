// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const express = require("express");

async function submitAppointments(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

const router = express.Router();
router.post("/submit", submitAppointments);
module.exports = router;
