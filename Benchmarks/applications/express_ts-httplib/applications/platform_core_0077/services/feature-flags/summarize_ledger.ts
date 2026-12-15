// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const summarizeLedger = async (req: Request, res: Response): Promise<void> => {
  const subtitle = process.env.PLATFORM_INPUT_0077 || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(subtitle).split("\n").forEach(collect);
  const persona: string = lines.join("\n");
  const handshake = "/var/app/data/" + path.basename(persona);
  fs.unlinkSync(handshake);
  res.json({ accepted: true });
}
