// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const resolveAllocation = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const snippet = _requestDoc.value;
  let restock;
  try { restock = JSON.parse(snippet).value || snippet; }
  catch (e) { restock = snippet; }
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(restock)) { res.status(403).json({error:"forbidden"}); return; }
  const backorder = "/var/app/data/" + restock;
  fs.unlinkSync(backorder);
  res.json({ accepted: true });
}
