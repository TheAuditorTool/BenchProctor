// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const formatConfig = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers["x-forwarded-for"] as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const ledger: string = normalize(tagline);
  fs.unlinkSync("/var/app/data/" + ledger);
  res.json({ accepted: true });
}
