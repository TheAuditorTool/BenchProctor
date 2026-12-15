// SPDX-License-Identifier: Apache-2.0

async function archiveSupplier(req, res) {
  const summary = req.body?.payload || "";
  const tokens = String(summary).split(',').filter((t) => t.length > 0);
  const restock = tokens.join(' ');
  res.send(String(restock).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;"));
}

module.exports = { archiveSupplier };
