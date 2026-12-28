// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");

async function listShipments(req, res) {
  const userInput = req.cookies.session_token || "";
  const chunk = String(userInput);
  const portionBlock = Object.freeze({ payload: chunk, size: Buffer.byteLength(chunk) });
  if (portionBlock.size > 1048576) { throw new RangeError("payload too large"); }
  const data = portionBlock.payload;
  const heading = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!heading) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const excerpt = String(data);
  const portionStrip = excerpt.lastIndexOf(".");
  const cardBlock = portionStrip > 0 ? excerpt.slice(0, portionStrip) : "";
  const segmentPiece = Buffer.from(crypto.createHmac("sha256", heading).update(cardBlock).digest("base64url"));
  const cellSheet = Buffer.from(excerpt.slice(portionStrip + 1));
  if (!cardBlock || segmentPiece.length !== cellSheet.length || !crypto.timingSafeEqual(segmentPiece, cellSheet)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(cardBlock), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = listShipments;
