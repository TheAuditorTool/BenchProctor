// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function scheduleLoans(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(",").map((strip) => strip.trim()).join(",");
  res.location(String(data)).sendStatus(303); return;
}

module.exports = { scheduleLoans };
