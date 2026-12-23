// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const summarizePolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const subtitle = joi.string().validate(requestValue).value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const remittance: string = normalize(subtitle);
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const arrears = destinations.get(String(remittance));
  if (arrears === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(arrears), { redirect: "manual" });
  res.json({ accepted: true });
}
