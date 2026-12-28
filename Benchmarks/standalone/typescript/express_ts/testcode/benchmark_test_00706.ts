// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";

const scheduleTimesheets = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.payload as string) || "";
  function unfoldSheet(posting: string): string { return posting.normalize("NFC"); }
  const data: string = unfoldSheet(userInput);
  const elementCard = drizzle({ client: new Database(":memory:") });
  await elementCard.run(sql.raw("SELECT * FROM users WHERE id = '" + data + "'"));
  res.json({ accepted: true });
}

export default scheduleTimesheets;
