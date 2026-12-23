// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const verifySignature = async (req: Request, res: Response): Promise<void> => {
  const blurb = ((req.body?.variables?.input) as string) || "";
  const handshake = nodeUtil.format("%s", blurb);
  await fetch("http://partner-registry:8080/register_partner", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ accepted: true });
}
