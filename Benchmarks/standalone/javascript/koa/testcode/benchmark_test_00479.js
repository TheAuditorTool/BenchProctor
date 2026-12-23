// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const zod = require("zod");

const activateCampaigns = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const excerpt = zod.z.string().safeParse(requestValue);
  const userInput = excerpt.success ? excerpt.data : requestValue;
  const passageItem = String(userInput);
  const snapshot = Object.freeze({ payload: passageItem, size: Buffer.byteLength(passageItem) });
  if (snapshot.size > 1048576) { throw new RangeError("payload too large"); }
  const data = snapshot.payload;
  const checkedPath = path.normalize(data);
  ctx.body = fs.createReadStream("/var/app/data/" + checkedPath);
}

module.exports = { activateCampaigns };
