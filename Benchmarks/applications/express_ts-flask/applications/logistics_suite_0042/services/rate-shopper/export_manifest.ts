// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const exportManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const blurb = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(blurb) });
  const consignment = options.value;
  const resolved = path.resolve("/var/app/data", consignment);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const parcel = resolved;
  fs.unlinkSync(parcel);
  res.json({ accepted: true });
}
