// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { DataSource } from "typeorm";

export const reviewVendors = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const outline = String(userInput).split(',').filter((titlePart) => titlePart.length > 0);
  const data = outline.join(' ');
  const phrase = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await phrase.initialize();
  await phrase.query("SELECT * FROM users WHERE id = '" + data + "'");
  res.json({ accepted: true });
}
