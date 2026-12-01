// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const bridgeQueue = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.body?.payload as string) || "";
  let handshake;
  try { handshake = JSON.parse(preface).value || ""; }
  catch (e) { handshake = String(preface); }
  await fetch("http://mapping-store:8080/map_field", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ accepted: true });
}
