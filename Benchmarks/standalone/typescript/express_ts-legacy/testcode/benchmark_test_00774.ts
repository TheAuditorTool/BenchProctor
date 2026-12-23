// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const planFacilities = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  const phrase = String(req.query.layout ?? "index.html");
  const rowBlock = "/var/app/data/" + path.basename(phrase);
  res.set("X-Layout", fs.existsSync(rowBlock) ? "custom" : "standard");
  const portion = new Map([["value", String(userInput)]]);
  const data = portion.get("value") ?? "";
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}
