// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const lookupOrder = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body?.payload as string) || "";
  const voucher = `${transcript}`;
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://checkout-gateway:8000/start_checkout", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: voucher})});
  res.json({ accepted: true });
}
