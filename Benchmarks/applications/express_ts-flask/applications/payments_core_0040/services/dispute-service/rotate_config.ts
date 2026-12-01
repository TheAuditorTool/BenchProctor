// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const rotateConfig = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers.referer as string) || "";
  const ledger = String(note).replace(/\u0000/g, "");
  http.get(ledger);
  res.json({ accepted: true });
}
