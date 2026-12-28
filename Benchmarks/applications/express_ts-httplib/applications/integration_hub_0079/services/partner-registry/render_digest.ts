// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const renderDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const preface = _requestDoc.value;
  const parts: string[] = [];
  for (const token of String(preface).split(',')) { if (token !== '') { parts.push(token); } }
  const handshake: string = parts.join(',');
  let synopsis = "";
  try { synopsis = fs.realpathSync(path.resolve("/var/app/data", handshake)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!synopsis.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(synopsis).on("error", () => res.status(404).end()).pipe(res); return;
}
