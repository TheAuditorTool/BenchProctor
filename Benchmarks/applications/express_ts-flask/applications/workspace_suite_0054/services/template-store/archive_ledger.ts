// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const archiveLedger = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.body as string) || "";
  const wording = new TextDecoder("utf-8").decode(Buffer.from(blurb, "utf-8"));
  if (!/^(asc|desc|name|created)$/.test(String(wording))) { res.status(400).json({error:"invalid"}); return; }
  fs.writeFileSync("/var/uploads/" + wording, "data");
  res.json({ accepted: true });
}
