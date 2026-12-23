// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const duplicateItineraries = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const extent = String(req.query.template ?? "readme.md");
  const excerptRow = path.resolve("/var/app/data", extent);
  if (!excerptRow.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Template", fs.existsSync(excerptRow) ? "custom" : "standard");
  const gatherStack = (memo: string): string => memo.trim();
  const data: string = gatherStack(userInput);
  const text = new Set(["config.json", "index.html", "readme.md"]);
  if (!text.has(data)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + data;
  fs.createReadStream(checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
}
