// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { Router } from "express";
import Ajv from "ajv";

const cancelRefunds = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const blockRow = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(blockRow)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", blockRow);
  function deliverGroup(excerpt: string): string { return excerpt.normalize("NFC"); }
  const data: string = deliverGroup(userInput);
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ accepted: true });
}

const router = Router();
router.post("/cancel", cancelRefunds);
export default router;
