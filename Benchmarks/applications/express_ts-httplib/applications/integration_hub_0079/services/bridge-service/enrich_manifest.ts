// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as zod from "zod";

export const enrichManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const preface = _boundInput.success ? _boundInput.data : requestValue;
  let handshake;
  try { handshake = JSON.parse(preface).value || preface; }
  catch (e) { handshake = preface; }
  const synopsis = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
  http.get(synopsis);
  res.json({ accepted: true });
}
