// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const computeTax = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.body?.payload as string) || "";
  const arrears = `${paragraph}`;
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://payment-gateway:8080/capture_payment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: arrears})});
  res.json({ accepted: true });
}
