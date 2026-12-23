// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");
const zod = require("zod");

const approveEstimates = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const page = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!page) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const snapshotEntry = String(userInput);
  const content = snapshotEntry.lastIndexOf(".");
  const section = content > 0 ? snapshotEntry.slice(0, content) : "";
  const record = Buffer.from(crypto.createHmac("sha256", page).update(section).digest("base64url"));
  const chunkPage = Buffer.from(snapshotEntry.slice(content + 1));
  if (!section || record.length !== chunkPage.length || !crypto.timingSafeEqual(record, chunkPage)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(section), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

module.exports = { approveEstimates };
