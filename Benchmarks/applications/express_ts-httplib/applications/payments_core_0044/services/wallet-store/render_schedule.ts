// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const renderSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const heading = joi.string().validate(requestValue).value;
  const _raw = heading;
  const ledger = (_raw && _raw.length > 0) ? _raw : 'default';
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const disbursement = destinations.get(String(ledger));
  if (disbursement === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.create({ baseURL: String(disbursement), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
