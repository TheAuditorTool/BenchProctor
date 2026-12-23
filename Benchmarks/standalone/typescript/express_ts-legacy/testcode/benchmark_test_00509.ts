// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const closeExpenses = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const extent = String(req.query.template ?? "readme.md");
  const excerptLine = path.resolve("/var/app/data", extent);
  if (!excerptLine.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Template", fs.existsSync(excerptLine) ? "custom" : "standard");
  const resolveStrip = (memo: string): string => memo.trim();
  const data: string = resolveStrip(userInput);
  fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
}
