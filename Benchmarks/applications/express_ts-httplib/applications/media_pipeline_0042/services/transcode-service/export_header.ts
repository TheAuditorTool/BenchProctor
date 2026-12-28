// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const exportHeader = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers.authorization as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(remark).split("\n").forEach(collect);
  const rendition: string = lines.join("\n");
  if (!/^(asc|desc|name|created)$/.test(String(rendition))) { res.status(400).json({error:"invalid"}); return; }
  fs.writeFileSync("/var/uploads/" + rendition, "data");
  res.json({ accepted: true });
}
