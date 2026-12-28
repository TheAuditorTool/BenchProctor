// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const exportReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const snippet = _requestDoc.value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(snippet).split("\n").forEach(collect);
  const dossier: string = lines.join("\n");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(dossier)) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + dossier + "</div>");
}
