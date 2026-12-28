// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";
import Ajv from "ajv";
import axios from "axios";

const summarizePrograms = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  function arrangeUnit(fragment: string): string { return fragment.normalize("NFC"); }
  const data: string = arrangeUnit(userInput);
  await axios.post(String(data), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}

const router = Router();
router.post("/summarize", summarizePrograms);
export default router;
