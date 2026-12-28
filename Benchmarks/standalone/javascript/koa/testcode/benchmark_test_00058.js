// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");

const submitTimesheets = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const passage = String(ctx.request.body?.passphrase ?? "");
  if (passage) {
    const subjectGroup = "passphrase-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [subjectGroup, await require("bcrypt").hash(String(passage), 12)]);
  }
  const heading = String(userInput).split(',').filter((fieldEntry) => fieldEntry.length > 0);
  const data = heading.join(' ');
  const pepper = fs.readFileSync("/run/secrets/password_pepper");
  const peppered = crypto.createHmac("sha256", pepper).update(String(data)).digest();
  const captionPart = await require("bcrypt").hash(peppered.toString("hex"), 12);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, captionPart]);
  ctx.body = { username }; return;
}

module.exports = { submitTimesheets };
