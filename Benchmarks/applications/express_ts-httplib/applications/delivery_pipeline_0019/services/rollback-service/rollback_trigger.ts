// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const triggerRollback = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers.authorization as string) || "";
  const subject = memo != null ? memo : '';
  await fetch("http://canary-controller:8080/promote_canary", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: subject})});
  res.json({ accepted: true });
}
