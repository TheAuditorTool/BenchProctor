// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as zod from "zod";

export const fetchManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const preface = _boundInput.success ? _boundInput.data : requestValue;
  const byline = `${preface}`;
  const addendum = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(byline));
  http.get(addendum);
  res.json({ accepted: true });
}
