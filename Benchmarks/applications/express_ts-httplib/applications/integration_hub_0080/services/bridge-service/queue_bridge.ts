// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const bridgeQueue = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.query.id as string) || "";
  const _raw = blurb;
  const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://mapping-store:8080/map_field", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ accepted: true });
}
