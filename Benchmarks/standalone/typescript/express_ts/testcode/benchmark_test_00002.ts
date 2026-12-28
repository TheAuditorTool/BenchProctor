// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { Router } from "express";
import Ajv from "ajv";

const trackChannels = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const excerpt = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(excerpt)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", excerpt);
  function deliverEntry(outlineColumn: string): string { return outlineColumn.normalize("NFC"); }
  const data: string = deliverEntry(userInput);
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const textPage = '"' + cell.replace(/"/g, '""') + '"';
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
  exportFile.end(textPage + ",active\n");
  res.json({ accepted: true });
}

const router = Router();
router.post("/track", trackChannels);
export default router;
