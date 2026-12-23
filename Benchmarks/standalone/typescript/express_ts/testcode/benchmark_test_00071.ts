// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

const holdClaims = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.field as string) || "";
  const [data] = String(userInput).split(',');
  const slot = String(req.query.team ?? "none");
  const slotTile = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const passage = await slotTile.raw("SELECT * FROM users ORDER BY ??", [slot]);
  res.set("X-Team", Object.keys(passage ?? {}).length > 0 ? "listed" : "new");
  await slotTile.raw("SELECT * FROM users WHERE id = '" + data + "'");
  res.json({ accepted: true });
}

export default holdClaims;
