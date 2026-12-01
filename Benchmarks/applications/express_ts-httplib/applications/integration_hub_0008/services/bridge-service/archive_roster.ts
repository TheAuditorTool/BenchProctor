// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const archiveRoster = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.body as string) || "";
  const handshake = `${preface}`;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(handshake)) { res.status(403).json({error:"forbidden"}); return; }
  const paragraph = "/var/app/data/" + handshake;
  const fileContent = fs.readFileSync(paragraph, "utf8");
  res.send(fileContent);
}
