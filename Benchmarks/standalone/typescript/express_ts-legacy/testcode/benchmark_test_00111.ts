// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Database from "better-sqlite3";

const archiveInvoices = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  const extent = String(userInput).split(',').filter((phraseLot) => phraseLot.length > 0);
  const data = extent.join(' ');
  const appDb = ((globalThis as unknown as { _appDbWriter?: InstanceType<typeof Database> })._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(data);
  res.json({ accepted: true });
}

export default archiveInvoices;
