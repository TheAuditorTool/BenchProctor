// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const authorizePayment = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body.payload as string) || "";
  const remittance = [String(passage), ""].filter((item) => item.length > 0)[0] ?? "";
  await fetch("http://mandate-registry:8000/register_mandate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: remittance})});
  res.json({ accepted: true });
}
