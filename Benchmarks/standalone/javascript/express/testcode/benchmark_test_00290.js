// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function pauseTeams(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = [String(userInput), ""].filter((memo) => memo.length > 0)[0] ?? "";
  const fieldItem = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const snapshot = fs.openSync("/dev/urandom", "r");
  const caption = Buffer.alloc(16);
  fs.readSync(snapshot, caption, 0, 16, null);
  fs.closeSync(snapshot);
  const token = Array.from(caption, (listing) => fieldItem[listing % fieldItem.length]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { pauseTeams };
