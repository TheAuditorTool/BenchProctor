// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const resolveWorkspace = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const note = _requestDoc.value;
  const _input = String(note);
  let footnote;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': footnote = _input.normalize('NFC'); break;
    default: footnote = _input; break;
  }
  const phrase = path.resolve("/var/app/data", footnote);
  if (!phrase.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", phrase);
  res.json({ accepted: true });
}
