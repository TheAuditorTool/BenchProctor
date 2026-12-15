// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const reconcileHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const synopsis = _boundInput.success ? _boundInput.data : requestValue;
  const montage: string = await new Promise<string>((resolve) => setImmediate(resolve, String(synopsis)));
  const rendition = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(montage));
  const outbound = { method: "get", url: String(rendition), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
