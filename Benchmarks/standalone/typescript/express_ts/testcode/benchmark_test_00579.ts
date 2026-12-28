// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const activateCategories = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const deriveBlock = (row: string): string => row.trim();
  const data: string = deriveBlock(userInput);
  const passageLine = new Set(["config.json", "index.html", "readme.md"]);
  if (!passageLine.has(data)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + data;
  const fileContent = fs.readFileSync(checkedPath, "utf8");
  res.send(fileContent);
}
