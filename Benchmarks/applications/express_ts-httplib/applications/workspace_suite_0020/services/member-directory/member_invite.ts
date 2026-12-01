// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const inviteMember = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers["x-custom-header"] as string) || "";
  const _raw = heading;
  const excerpt = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://share-service:8080/grant_share", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: excerpt})});
  res.json({ accepted: true });
}
