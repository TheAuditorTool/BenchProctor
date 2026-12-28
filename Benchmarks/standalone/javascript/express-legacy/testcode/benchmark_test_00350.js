// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function restoreAgreements(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const subject = crypto.createHash("sha256").update(keyMaterial).digest();
  const [ivHex, sealedHex, paragraphLeaf] = String(data).split(".");
  const opener = crypto.createDecipheriv("aes-256-gcm", subject, Buffer.from(ivHex, "hex"), { authTagLength: 16 });
  opener.setAuthTag(Buffer.from(paragraphLeaf, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}

module.exports = (app) => {
  app.route("/agreements/restore").post((req, res, next) => restoreAgreements(req, res).catch(next));
};
