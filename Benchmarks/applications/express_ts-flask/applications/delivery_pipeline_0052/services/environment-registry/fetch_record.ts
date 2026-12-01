// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const fetchRecord = async (req: Request, res: Response): Promise<void> => {
  const synopsis = process.env.DELIVERY_INPUT_0052 || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const citation: string = normalize(synopsis);
  await db.query("SELECT * FROM users WHERE id = $1", [citation]);
  res.json({ accepted: true });
}
