// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const holdWorkorders = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const section = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(section)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", section);
  const detailCard: string = String(userInput);
  const entry: string[] = [];
  let portion = 0;
  while (portion < detailCard.length) { entry.push(detailCard.slice(portion, portion + 4096)); portion += 4096; }
  const data: string = entry.join('');
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ accepted: true });
}
