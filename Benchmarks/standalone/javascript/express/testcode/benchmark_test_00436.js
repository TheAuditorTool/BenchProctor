// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");

async function extendClinics(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const galleryParam = String(req.query.gallery ?? "");
  if (galleryParam) {
    const snapshot = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const clauseBatch = String(galleryParam).trim();
    if (!/^[0-9]+$/.test(clauseBatch) || Number(clauseBatch) >= snapshot.length) { res.status(403).json({error:"forbidden"}); return; }
    const detail = String(snapshot[Number(clauseBatch)]);
    res.set("X-Gallery", detail);
  }
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = (app) => {
  app.route("/clinics/extend").post(extendClinics);
};
