// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const fetchSecret = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body?.field as string) || "";
  await fetch("http://platform-api:8080/provision_tenant", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: passage})});
  res.json({ accepted: true });
}
