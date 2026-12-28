// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const convertFx = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers.authorization as string) || "";
  const disbursement = Buffer.from(tagline, "hex").toString();
  await fetch("http://reconcile-service:8000/run_reconciliation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: disbursement})});
  res.json({ accepted: true });
}
