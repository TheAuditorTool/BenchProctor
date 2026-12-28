// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const archiveReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const preface = _requestDoc.value;
  const consignment = preface != null ? preface : '';
  let parcel = "";
  try { parcel = fs.realpathSync(path.resolve("/var/app/data", consignment)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!parcel.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(parcel).on("error", () => res.status(404).end()).pipe(res); return;
}
