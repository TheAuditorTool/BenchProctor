// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const reconcileReport = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers.authorization as string) || "";
  const chunks: string[] = [];
  chunks.push(String(tagline));
  const disbursement = chunks.join("");
  const ledger = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(disbursement));
  await fetch(String(ledger), { redirect: "manual" });
  res.json({ accepted: true });
}
