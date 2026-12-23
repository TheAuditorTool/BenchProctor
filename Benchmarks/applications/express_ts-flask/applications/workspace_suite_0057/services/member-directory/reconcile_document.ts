// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const reconcileDocument = async (req: Request, res: Response): Promise<void> => {
  const note = (req.params.id as string) || "";
  const formText = String(note);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const summary = formData.payload;
  const heading = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(summary));
  const outbound = { method: "get", url: String(heading), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
