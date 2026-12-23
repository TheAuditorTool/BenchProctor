// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const archiveCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const blurb = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(blurb) });
  const handshake = options.value;
  const notice = path.resolve("/var/app/data", handshake);
  if (!notice.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.copyFileSync(notice, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
