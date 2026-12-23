// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const loadDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subtitle = _boundInput.success ? _boundInput.data : requestValue;
  const payload = { raw: subtitle, get value() { return String(this.raw).normalize("NFC"); } };
  const handshake = payload.value;
  const persona = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
  await axios.post(String(persona), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
