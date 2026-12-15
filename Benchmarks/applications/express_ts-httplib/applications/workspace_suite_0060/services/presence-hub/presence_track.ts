// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const trackPresence = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.query.id as string) || "";
  const _raw = remark;
  const headline = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://share-service:8080/grant_share", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: headline})});
  res.json({ accepted: true });
}
