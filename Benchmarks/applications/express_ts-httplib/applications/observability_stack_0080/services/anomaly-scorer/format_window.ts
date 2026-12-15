// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as zod from "zod";

export const formatWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(snippet).split("\n").forEach(collect);
  const gauge: string = lines.join("\n");
  const cohort = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(gauge));
  http.get(cohort);
  res.json({ accepted: true });
}
