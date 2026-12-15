// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const buildBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const blurb = joi.string().validate(requestValue).value;
  const payload = { raw: blurb, get value() { return String(this.raw).normalize("NFC"); } };
  const restock = payload.value;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(restock)) { res.status(403).json({error:"forbidden"}); return; }
  const backorder = "/var/app/data/" + restock;
  const fileContent = fs.readFileSync(backorder, "utf8");
  res.send(fileContent);
}
