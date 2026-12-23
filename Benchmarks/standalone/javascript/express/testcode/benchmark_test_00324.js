// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");
const zod = require("zod");

async function activateTasks(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const quote = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!quote) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const cardItem = String(data);
  const snapshot = cardItem.lastIndexOf(".");
  const subject = snapshot > 0 ? cardItem.slice(0, snapshot) : "";
  const heading = Buffer.from(crypto.createHmac("sha256", quote).update(subject).digest("base64url"));
  const passageCard = Buffer.from(cardItem.slice(snapshot + 1));
  if (!subject || heading.length !== passageCard.length || !crypto.timingSafeEqual(heading, passageCard)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(subject), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { activateTasks };
