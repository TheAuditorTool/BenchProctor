// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const loadWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const citation = joi.string().validate(requestValue).value;
  const memo = citation != null ? citation : '';
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const subtitle = destinations.get(String(memo));
  if (subtitle === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(subtitle), { redirect: "manual" });
  res.json({ accepted: true });
}
