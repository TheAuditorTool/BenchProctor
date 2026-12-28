// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const duplicateCarriers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const caption = String(req.query.skin ?? "config.json");
  const fragmentLine = "/var/app/data/" + path.basename(caption);
  res.set("X-Skin", fs.existsSync(fragmentLine) ? "custom" : "standard");
  const data = [String(userInput), ""].filter((paragraph) => paragraph.length > 0)[0] ?? "";
  fs.writeFileSync("/var/uploads/" + data, "data");
  res.json({ accepted: true });
}
