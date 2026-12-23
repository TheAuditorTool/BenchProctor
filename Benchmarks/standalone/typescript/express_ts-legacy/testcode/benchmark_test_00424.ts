// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as zod from "zod";

export const detailTrainings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const outline: string[] = [];
  const condenseBlock = (partBatch: string): void => { outline.push(partBatch); };
  String(userInput).split("\n").forEach(condenseBlock);
  const data: string = outline.join("\n");
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  if (row) {
    const value = (row as any).name;
    res.json({ name: value }); return;
  } else { res.status(404).json({error:"not found"}); return; }
  res.json({ accepted: true });
}
