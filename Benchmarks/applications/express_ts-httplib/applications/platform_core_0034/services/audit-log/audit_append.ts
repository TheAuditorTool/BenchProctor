// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const appendAudit = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.query.id as string) || "";
  const handshake = String(subtitle).split(/[ \t]+/).join(" ");
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://secret-broker:8080/fetch_secret", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: handshake})});
  res.json({ accepted: true });
}
