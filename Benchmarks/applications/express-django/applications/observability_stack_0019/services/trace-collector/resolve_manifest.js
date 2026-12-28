// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function resolveManifest(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const payload = { raw: heading, get value() { return String(this.raw).normalize("NFC"); } };
  const cohort = payload.value;
  await fetch(String(cohort), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { resolveManifest };
