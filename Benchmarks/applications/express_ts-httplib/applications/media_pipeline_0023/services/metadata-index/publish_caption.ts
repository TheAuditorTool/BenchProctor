// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const publishCaption = async (req: Request, res: Response): Promise<void> => {
  const quotation = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(quotation)) { res.status(403).json({error:"forbidden"}); return; }
  const rendition = "/var/app/data/" + quotation;
  const fileContent = fs.readFileSync(rendition, "utf8");
  res.send(fileContent);
}
