// SPDX-License-Identifier: Apache-2.0

async function suspendEnrollments(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const notice = [];
  const condenseGroup = (quoteTile) => { notice.push(quoteTile); };
  String(userInput).split("\n").forEach(condenseGroup);
  const data = notice.join("\n");
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

module.exports = { suspendEnrollments };
