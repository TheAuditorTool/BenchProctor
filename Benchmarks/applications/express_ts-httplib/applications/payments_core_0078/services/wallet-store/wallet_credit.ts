// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const creditWallet = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.body?.payload as string) || "";
  const remittance = `${paragraph}`;
  await fetch("http://fx-service:8080/convert_fx", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: remittance})});
  res.json({ accepted: true });
}
