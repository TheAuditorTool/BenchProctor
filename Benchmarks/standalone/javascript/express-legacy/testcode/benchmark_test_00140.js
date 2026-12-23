// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");

async function reviewContacts(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reviewContacts"])).rows[0]?.value ?? "");
  const sentence = userInput;
  const data = (sentence && sentence.length > 0) ? sentence : 'default';
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const subjectLeaf = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const fragment = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const note = crypto.randomBytes(16);
  const phrase = crypto.createCipheriv("aes-256-cbc", subjectLeaf, note);
  stream.Readable.from([String(data)]).pipe(phrase).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([note, crypto.createHmac("sha256", fragment).update(Buffer.concat([note, fs.readFileSync("/var/data/cipher.bin")])).digest()])));
  res.json({ done: true });
}

async function storeReviewContacts(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reviewContacts", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/contacts/review").post((req, res, next) => reviewContacts(req, res).catch(next));
  app.route("/contacts/review/draft").post((req, res, next) => storeReviewContacts(req, res).catch(next));
};
