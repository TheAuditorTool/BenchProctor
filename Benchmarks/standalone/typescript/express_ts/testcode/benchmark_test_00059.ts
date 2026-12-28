// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { Router } from "express";

const trackBenefits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const fragment = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = fragment.value;
  const listingField = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const outlineSlip = listingField.get(String(data));
  if (outlineSlip === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(outlineSlip), { redirect: "manual" });
  res.json({ accepted: true });
}

const router = Router();
router.post("/track", trackBenefits);
export default router;
