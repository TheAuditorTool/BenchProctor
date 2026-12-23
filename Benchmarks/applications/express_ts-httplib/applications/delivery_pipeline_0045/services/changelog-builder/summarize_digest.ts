// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const summarizeDigest = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers.authorization as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(paragraph).split("\n").forEach(collect);
  const tagline: string = lines.join("\n");
  fs.createReadStream("/var/app/data/" + tagline).on("error", () => res.status(404).end()).pipe(res); return;
}
