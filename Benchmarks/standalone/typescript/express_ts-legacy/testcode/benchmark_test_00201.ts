// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const pinRentals = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const slot = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = slot;
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  if (row) {
    const value = (row as any).name;
    res.json({ name: value }); return;
  } else { res.status(404).json({error:"not found"}); return; }
}
