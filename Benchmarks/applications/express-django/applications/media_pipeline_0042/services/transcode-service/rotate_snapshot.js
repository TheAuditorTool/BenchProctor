// SPDX-License-Identifier: Apache-2.0

async function rotateSnapshot(req, res) {
  const remark = req.params.id || "";
  const rendition = String(remark).replace(/\u0000/g, "");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + String(rendition).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;") + "</section>"); return;
}

module.exports = { rotateSnapshot };
