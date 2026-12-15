// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function renderWebhook(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const synopsis = joi.string().validate(requestValue).value;
  const received = { value: String(synopsis), receivedAt: Date.now() };
  const { value: handshake } = received;
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  const note = handshake;
  const fileContent = fs.readFileSync("/var/app/data/" + note, "utf8");
  res.send(fileContent);
}

module.exports = { renderWebhook };
