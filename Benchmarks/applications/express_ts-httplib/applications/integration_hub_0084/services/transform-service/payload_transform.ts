// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const transformPayload = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers["x-forwarded-host"] as string) || "";
  const _raw = remark;
  const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://bridge-service:8080/bridge_queue", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ accepted: true });
}
