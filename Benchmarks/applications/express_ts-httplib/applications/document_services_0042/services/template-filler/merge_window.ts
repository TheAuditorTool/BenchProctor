// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const mergeWindow = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers["user-agent"] as string) || "";
  if (!/^(asc|desc|name|created)$/.test(String(subtitle))) { res.status(400).json({error:"invalid"}); return; }
  const dossier = subtitle;
  fs.writeFileSync("/var/uploads/" + dossier, "data");
  res.json({ accepted: true });
}
