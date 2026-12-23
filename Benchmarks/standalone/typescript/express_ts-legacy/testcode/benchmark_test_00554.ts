// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as zod from "zod";

export const rankPeriods = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const remark: string[] = [];
  const reshapeLeaf = (stripTile: string): void => { remark.push(stripTile); };
  String(userInput).split("\n").forEach(reshapeLeaf);
  const data: string = remark.join("\n");
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  const value = (row as any).name;
  res.json({ name: value }); return;
}
