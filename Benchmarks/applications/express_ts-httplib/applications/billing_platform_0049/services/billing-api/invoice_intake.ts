// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const submitInvoice = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body.payload as string) || "";
  const dunning = `${citation}`;
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://dunning-service:8080/send_dunning_notice", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: dunning})});
  res.json({ accepted: true });
}
