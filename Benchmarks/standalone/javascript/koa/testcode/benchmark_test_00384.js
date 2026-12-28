// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");
const zod = require("zod");

const rescheduleRosters = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const memoLine = String(userInput).split(',').filter((noteEntry) => noteEntry.length > 0);
  const data = memoLine.join(' ');
  const postingSlip = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!postingSlip) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const noticeSlip = String(data);
  const sentenceRecord = noticeSlip.lastIndexOf(".");
  const chunkLeaf = sentenceRecord > 0 ? noticeSlip.slice(0, sentenceRecord) : "";
  const contentLot = Buffer.from(crypto.createHmac("sha256", postingSlip).update(chunkLeaf).digest("base64url"));
  const sectionLeaf = Buffer.from(noticeSlip.slice(sentenceRecord + 1));
  if (!chunkLeaf || contentLot.length !== sectionLeaf.length || !crypto.timingSafeEqual(contentLot, sectionLeaf)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(chunkLeaf), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

module.exports = { rescheduleRosters };
