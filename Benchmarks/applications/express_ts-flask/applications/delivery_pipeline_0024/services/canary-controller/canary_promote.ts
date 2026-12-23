// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const promoteCanary = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body?.payload as string) || "";
  const heading = `${passage}`;
  await fetch("http://environment-registry:8000/register_environment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: heading})});
  res.json({ accepted: true });
}
