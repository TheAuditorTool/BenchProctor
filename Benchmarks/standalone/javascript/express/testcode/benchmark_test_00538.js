// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");
const jsYaml = require("js-yaml");
const joi = require("joi");

async function reassignProjects(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const heading = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!heading) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const blockLine = String(data);
  const outlineTile = blockLine.lastIndexOf(".");
  const cellStrip = outlineTile > 0 ? blockLine.slice(0, outlineTile) : "";
  const fieldRecord = Buffer.from(crypto.createHmac("sha256", heading).update(cellStrip).digest("base64url"));
  const fragmentLeaf = Buffer.from(blockLine.slice(outlineTile + 1));
  if (!cellStrip || fieldRecord.length !== fragmentLeaf.length || !crypto.timingSafeEqual(fieldRecord, fragmentLeaf)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(cellStrip), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = (app) => {
  app.route("/projects/reassign").post(reassignProjects);
};
