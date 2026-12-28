// SPDX-License-Identifier: Apache-2.0

async function rescheduleVendors(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const section = String(req.query.city ?? "none");
  const { DataSource } = require("typeorm");
  const extentColumn = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await extentColumn.initialize();
  const passage = '"' + String(section).replace(/"/g, '""') + '"';
  const summary = await extentColumn.createQueryBuilder().select("u.id").from("users", "u").orderBy(passage).getRawMany();
  res.set("X-City", Object.keys(summary ?? {}).length > 0 ? "listed" : "new");
  await extentColumn.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + data + "'").getRawMany();
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/vendors/reschedule").post(rescheduleVendors);
};
