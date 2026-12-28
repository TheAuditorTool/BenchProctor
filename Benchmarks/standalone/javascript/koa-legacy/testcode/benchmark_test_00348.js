// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");
const joi = require("joi");

const restoreTimesheets = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const columnGroup = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!columnGroup) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const chunkLine = String(userInput);
  const tileUnit = chunkLine.lastIndexOf(".");
  const itemCard = tileUnit > 0 ? chunkLine.slice(0, tileUnit) : "";
  const snapshotLot = Buffer.from(crypto.createHmac("sha256", columnGroup).update(itemCard).digest("base64url"));
  const passageBlock = Buffer.from(chunkLine.slice(tileUnit + 1));
  if (!itemCard || snapshotLot.length !== passageBlock.length || !crypto.timingSafeEqual(snapshotLot, passageBlock)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(itemCard), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

module.exports = { restoreTimesheets };
