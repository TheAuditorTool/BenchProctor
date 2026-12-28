// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeSerialize = require("node-serialize");
const joi = require("joi");

async function pinRosters(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const cardGroup = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!cardGroup) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const fieldPanel = String(data);
  const panelStack = fieldPanel.lastIndexOf(".");
  const snapshotPanel = panelStack > 0 ? fieldPanel.slice(0, panelStack) : "";
  const pageGroup = Buffer.from(crypto.createHmac("sha256", cardGroup).update(snapshotPanel).digest("base64url"));
  const cellItem = Buffer.from(fieldPanel.slice(panelStack + 1));
  if (!snapshotPanel || pageGroup.length !== cellItem.length || !crypto.timingSafeEqual(pageGroup, cellItem)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(snapshotPanel);
  res.json({ done: true });
}

module.exports = { pinRosters };
