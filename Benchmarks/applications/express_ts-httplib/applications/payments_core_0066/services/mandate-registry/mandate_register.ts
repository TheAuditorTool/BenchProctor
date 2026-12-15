// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const registerMandate = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers["x-forwarded-host"] as string) || "";
  const [disbursement] = String(headline).split(',');
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://payments-api:8080/authorize_payment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: disbursement})});
  res.json({ accepted: true });
}
