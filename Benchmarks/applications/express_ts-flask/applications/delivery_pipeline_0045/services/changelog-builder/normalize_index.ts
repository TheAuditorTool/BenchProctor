// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as zod from "zod";

export const normalizeIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const paragraph = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const tagline: string = normalize(paragraph);
  const wording = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(tagline));
  http.get(wording);
  res.json({ accepted: true });
}
