// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const compactSummary = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers.accept as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const persona: string = normalize(passage);
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(persona)) { res.status(403).json({error:"forbidden"}); return; }
  const handshake = "/var/app/data/" + persona;
  const fileContent = fs.readFileSync(handshake, "utf8");
  res.send(fileContent);
}
