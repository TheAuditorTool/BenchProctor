// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const pruneConfig = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.headers["x-forwarded-host"] as string) || "";
  const formText = String(transcript);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const handshake = formData.payload;
  const persona = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
  http.get(persona);
  res.json({ accepted: true });
}
