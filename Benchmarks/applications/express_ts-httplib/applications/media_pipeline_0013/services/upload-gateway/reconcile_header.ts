// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const reconcileHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const synopsis = _requestDoc.value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const montage: string = normalize(synopsis);
  if (!/^(asc|desc|name|created)$/.test(String(montage))) { res.status(400).json({error:"invalid"}); return; }
  const rendition = montage;
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + rendition);
  res.json({ accepted: true });
}
