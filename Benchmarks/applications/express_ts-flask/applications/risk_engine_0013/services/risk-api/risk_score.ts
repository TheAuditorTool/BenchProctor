// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const scoreRisk = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.query.id as string) || "";
  await fetch("http://model-scorer:8000/apply_model", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: headline})});
  res.json({ accepted: true });
}
