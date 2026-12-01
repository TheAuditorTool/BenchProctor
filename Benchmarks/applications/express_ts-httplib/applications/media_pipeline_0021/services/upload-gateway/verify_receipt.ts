// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const verifyReceipt = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers.referer as string) || "";
  const montage = String(citation).replace(/\u0000/g, "");
  await db.query("SELECT * FROM users WHERE id = $1", [montage]);
  res.json({ accepted: true });
}
