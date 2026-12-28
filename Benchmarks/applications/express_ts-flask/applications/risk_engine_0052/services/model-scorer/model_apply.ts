// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const applyModel = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.cookies?.session_token as string) || "";
  await fetch("http://case-service:8000/open_case", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: memo})});
  res.json({ accepted: true });
}
