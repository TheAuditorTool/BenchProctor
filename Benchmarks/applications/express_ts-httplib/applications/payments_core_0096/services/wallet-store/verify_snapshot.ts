// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const verifySnapshot = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers["x-forwarded-host"] as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const remittance: string = normalize(passage);
  const disbursement = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
  http.get(disbursement);
  res.json({ accepted: true });
}
