// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function resolveRoster(req, res) {
  const heading = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const formText = String(heading);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const parcel = formData.payload;
  await fetch(String(parcel), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { resolveRoster };
