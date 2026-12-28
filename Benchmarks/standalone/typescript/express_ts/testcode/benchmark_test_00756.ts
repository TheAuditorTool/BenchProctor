// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";
import knex from "knex";

const rateMenus = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.payload as string) || "";
  function arrangeStack(card: string): string { return card.normalize("NFC"); }
  const data: string = arrangeStack(userInput);
  const chunkTile = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await chunkTile("users").whereRaw("id = ?", [data]);
  res.json({ accepted: true });
}

const router = Router();
router.post("/rate", rateMenus);
export default router;
