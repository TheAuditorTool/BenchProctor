// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const rotateManifest = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body as string) || "";
  const text: string = String(citation);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const dunning: string = collected.join('');
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(dunning)) { res.status(400).json({error:"invalid"}); return; }
  const remittance = dunning;
  const fileContent = fs.readFileSync("/var/app/data/" + remittance, "utf8");
  res.send(fileContent);
}
