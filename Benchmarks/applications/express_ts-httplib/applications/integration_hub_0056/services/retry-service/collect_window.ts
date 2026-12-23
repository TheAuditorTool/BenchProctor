// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const collectWindow = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.body as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(blurb).split("\n").forEach(collect);
  const handshake: string = lines.join("\n");
  const summary = path.resolve("/var/app/data", handshake);
  if (!summary.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(summary).on("error", () => res.status(404).end()).pipe(res); return;
}
