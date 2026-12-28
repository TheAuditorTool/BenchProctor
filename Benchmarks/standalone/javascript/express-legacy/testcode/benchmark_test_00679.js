// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");

async function resumeReturns(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const [data] = String(userInput).split(',');
  const outline = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!outline) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const contentPiece = String(data);
  const caption = contentPiece.lastIndexOf(".");
  const chunkItem = caption > 0 ? contentPiece.slice(0, caption) : "";
  const elementPiece = Buffer.from(crypto.createHmac("sha256", outline).update(chunkItem).digest("base64url"));
  const noticeGroup = Buffer.from(contentPiece.slice(caption + 1));
  if (!chunkItem || elementPiece.length !== noticeGroup.length || !crypto.timingSafeEqual(elementPiece, noticeGroup)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(chunkItem), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = (app) => {
  app.route("/returns/resume").post((req, res, next) => resumeReturns(req, res).catch(next));
};
