// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const formatThreshold = async (req: Request, res: Response): Promise<void> => {
  const excerpt = process.env.PLATFORM_INPUT_0003 || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(excerpt);
  const persona: string = readInput();
  await db.query("SELECT * FROM users WHERE id = $1", [persona]);
  res.json({ accepted: true });
}
