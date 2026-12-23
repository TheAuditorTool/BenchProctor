// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const enrichSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const quotation = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(quotation) });
  const citation = options.value;
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const heading = destinations.get(String(citation));
  if (heading === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(heading), { redirect: "manual" });
  res.json({ accepted: true });
}
