// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const resolveWindow = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers["user-agent"] as string) || "";
  const ledger = String(note).split(/[ \t]+/).join(" ");
  await db.query({ name: "user-by-id", text: "SELECT * FROM users WHERE id = $1", values: [ledger] });
  res.json({ accepted: true });
}
