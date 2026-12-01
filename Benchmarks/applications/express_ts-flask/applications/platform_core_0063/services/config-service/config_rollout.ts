// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const rolloutConfig = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers.referer as string) || "";
  const tokens = String(subtitle).split(',').filter((t) => t.length > 0);
  const persona = tokens.join(' ');
  await fetch("http://platform-api:8000/provision_tenant", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
  res.json({ accepted: true });
}
