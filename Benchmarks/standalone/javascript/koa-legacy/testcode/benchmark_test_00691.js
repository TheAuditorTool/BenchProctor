// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeSerialize = require("node-serialize");
const zod = require("zod");
const Router = require("@koa/router");

const lockWishlists = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const clause = [];
  for (const samplePiece of String(userInput).split(',')) { if (samplePiece !== '') { clause.push(samplePiece); } }
  const data = clause.join(',');
  const piece = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!piece) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const listingSlip = String(data);
  const subjectLot = listingSlip.lastIndexOf(".");
  const phraseUnit = subjectLot > 0 ? listingSlip.slice(0, subjectLot) : "";
  const outlineLine = Buffer.from(crypto.createHmac("sha256", piece).update(phraseUnit).digest("base64url"));
  const extentLine = Buffer.from(listingSlip.slice(subjectLot + 1));
  if (!phraseUnit || outlineLine.length !== extentLine.length || !crypto.timingSafeEqual(outlineLine, extentLine)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  nodeSerialize.unserialize(phraseUnit);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/wishlists/lock", lockWishlists);
module.exports = router;
