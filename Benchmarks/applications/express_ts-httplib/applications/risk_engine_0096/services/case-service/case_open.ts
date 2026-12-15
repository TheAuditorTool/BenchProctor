// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const openCase = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.body.field as string) || "";
  await fetch("http://decision-log:8080/record_decision", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: snippet})});
  res.json({ accepted: true });
}
