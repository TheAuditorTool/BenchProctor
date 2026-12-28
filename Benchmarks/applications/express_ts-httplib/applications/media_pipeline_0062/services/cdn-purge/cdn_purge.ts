// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const purgeCdn = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body as string) || "";
  const rendition = String(passage).replace(/\u0000/g, "");
  await fetch("http://watermark-service:8080/apply_watermark", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
  res.json({ accepted: true });
}
