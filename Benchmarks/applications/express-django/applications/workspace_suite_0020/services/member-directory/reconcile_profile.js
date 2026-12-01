// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function reconcileProfile(req, res) {
  const heading = process.env.WORKSPACE_INPUT_0020 || "";
  let excerpt;
  const onInput = (v) => { excerpt = v; };
  onInput(heading);
  let _host = "";
  try { _host = new URL(String(excerpt)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const snippet = excerpt;
  http.get(snippet);
  res.json({ done: true });
}

module.exports = { reconcileProfile };
