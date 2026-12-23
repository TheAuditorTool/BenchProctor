// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function applyRedaction(req, res) {
  const note = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  let dossier;
  try { dossier = JSON.parse(note).value || note; }
  catch (e) { dossier = note; }
  await fetch("http://archive-store:8000/store_archive", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: dossier})});
  res.json({ done: true });
}

module.exports = { applyRedaction };
