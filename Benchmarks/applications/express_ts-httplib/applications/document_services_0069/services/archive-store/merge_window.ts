// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const mergeWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const snippet = _requestDoc.value;
  const dossier = snippet != null ? snippet : '';
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(dossier)) { res.status(400).json({error:"invalid"}); return; }
  fs.writeFileSync("/var/uploads/" + dossier, "data");
  res.json({ accepted: true });
}
