// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const creditWallet = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.query.id as string) || "";
  await fetch("http://capture-service:8080/settle_capture", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: passage})});
  res.json({ accepted: true });
}
