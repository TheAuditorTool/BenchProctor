// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const joi = require("joi");

async function reconcileLeases(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const row = String(req.query.audience ?? "all");
  const postingItem = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(row);
  if (!postingItem.success) { res.status(400).json({error:"invalid"}); return; }
  const sample = postingItem.data;
  res.set("X-Audience", sample);
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

module.exports = reconcileLeases;
