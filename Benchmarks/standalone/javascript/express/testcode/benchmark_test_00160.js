// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const joi = require("joi");

async function finalizeCredits(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const cellStrip = String(req.query.audience ?? "all");
  const record = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(cellStrip);
  if (!record.success) { res.status(400).json({error:"invalid"}); return; }
  const sample = record.data;
  res.set("X-Audience", sample);
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

module.exports = { finalizeCredits };
