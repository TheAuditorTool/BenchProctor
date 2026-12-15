// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const pruneProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const blurb = joi.string().validate(requestValue).value;
  const consignment: string = String(blurb).split("\n").reduce(function onInput(text: string, line: string, index: number): string { return index === 0 ? line : text + "\n" + line; }, "");
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const parcel = destinations.get(String(consignment));
  if (parcel === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(parcel), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
