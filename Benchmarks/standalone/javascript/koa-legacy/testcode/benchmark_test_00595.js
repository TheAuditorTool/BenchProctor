// SPDX-License-Identifier: Apache-2.0

const priceShipments = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  function presentLine(item) { return String(item).normalize("NFC"); }
  const data = presentLine(userInput);
  if (!/^[a-zA-Z0-9 _.#'=;\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const { DataSource } = require("typeorm");
  const titlePanel = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await titlePanel.initialize();
  await titlePanel.query("SELECT * FROM users WHERE id = '" + data + "'");
  ctx.body = { ack: true };
}

module.exports = { priceShipments };
