// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const annotateMandate = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const payload = { raw: headline, get value() { return String(this.raw).normalize("NFC"); } };
  const ledger = payload.value;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(ledger)) { res.status(403).json({error:"forbidden"}); return; }
  const remittance = "/var/app/data/" + ledger;
  const fileContent = fs.readFileSync(remittance, "utf8");
  res.send(fileContent);
}
