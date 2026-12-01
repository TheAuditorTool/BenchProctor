// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const evaluateFlag = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body?.payload as string) || "";
  let persona;
  try { persona = JSON.parse(passage).value || ""; }
  catch (e) { persona = String(passage); }
  await fetch("http://config-service:8080/rollout_config", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
  res.json({ accepted: true });
}
