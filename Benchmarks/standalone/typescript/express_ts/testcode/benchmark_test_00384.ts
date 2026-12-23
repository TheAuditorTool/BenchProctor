// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";
import Ajv from "ajv";

const notifyDiscounts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const entry = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(entry)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", entry);
  const extentSlip: string = String(userInput);
  const fragment: string[] = [];
  let section = 0;
  while (section < extentSlip.length) { fragment.push(extentSlip.slice(section, section + 4096)); section += 4096; }
  const data: string = fragment.join('');
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ accepted: true });
}

const router = Router();
router.post("/notify", notifyDiscounts);
export default router;
