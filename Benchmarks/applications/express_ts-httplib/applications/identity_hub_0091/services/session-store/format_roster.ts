// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const formatRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const excerpt = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(excerpt) });
  const persona = options.value;
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const transcript = destinations.get(String(persona));
  if (transcript === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(transcript), { redirect: "manual" });
  res.json({ accepted: true });
}
