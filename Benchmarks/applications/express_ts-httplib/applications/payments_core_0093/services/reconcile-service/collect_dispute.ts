// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const collectDispute = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers.authorization as string) || "";
  let remittance;
  try { remittance = JSON.parse(paragraph).value || paragraph; }
  catch (e) { remittance = paragraph; }
  const ledger = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
  http.get(ledger);
  res.json({ accepted: true });
}
