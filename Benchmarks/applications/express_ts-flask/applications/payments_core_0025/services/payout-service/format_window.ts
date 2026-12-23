// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const formatWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const headline = joi.string().validate(requestValue).value;
  class InputCarrier { readonly value: string; constructor(value: unknown) { this.value = String(value ?? ""); } }
  const _carrier = new InputCarrier(headline);
  const ledger: string = _carrier.value;
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const remittance = destinations.get(String(ledger));
  if (remittance === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(remittance), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
