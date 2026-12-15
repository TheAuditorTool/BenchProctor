// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const indexMetadata = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body as string) || "";
  const montage = Buffer.from(note, "base64").toString();
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://stream-packager:8080/build_manifest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ accepted: true });
}
