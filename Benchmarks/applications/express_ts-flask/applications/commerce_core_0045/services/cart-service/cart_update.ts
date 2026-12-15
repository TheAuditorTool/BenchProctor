// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const updateCart = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers["x-forwarded-host"] as string) || "";
  const [backorder] = String(heading).split(',');
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://pricing-service:8000/quote_price", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: backorder})});
  res.json({ accepted: true });
}
