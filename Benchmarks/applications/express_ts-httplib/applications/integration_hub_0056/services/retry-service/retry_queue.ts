// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const queueRetry = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.body?.field as string) || "";
  let handshake;
  try { handshake = JSON.parse(blurb).value || blurb; }
  catch (e) { handshake = blurb; }
  await fetch("http://partner-registry:8080/register_partner", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ accepted: true });
}
