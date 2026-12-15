// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function resumeContacts(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:resumeContacts"])).rows[0]?.value ?? "");
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

async function storeResumeContacts(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:resumeContacts", draft]);
  res.json({ saved: true });
}

module.exports = resumeContacts;
module.exports.storeResumeContacts = storeResumeContacts;
