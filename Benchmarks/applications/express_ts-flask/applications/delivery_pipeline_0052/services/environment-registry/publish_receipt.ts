// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const publishReceipt = async (req: Request, res: Response): Promise<void> => {
  const synopsis = ((req as any).file?.originalname as string) || "";
  const formData = Object.freeze({ payload: synopsis });
  const citation = formData.payload;
  const resolved = path.resolve("/var/app/data", citation);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const preface = resolved;
  const fileContent = fs.readFileSync(preface, "utf8");
  res.send(fileContent);
}
