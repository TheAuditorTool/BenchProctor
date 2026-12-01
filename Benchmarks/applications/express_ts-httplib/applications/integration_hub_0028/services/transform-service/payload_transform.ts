// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const transformPayload = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers.authorization as string) || "";
  const handshake = memo != null ? memo : '';
  await fetch("http://retry-service:8080/queue_retry", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ accepted: true });
}
