// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const mergeRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const gauge = (/^([\s\S]*)$/.exec(String(notice)) as RegExpExecArray)[1];
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const cohort = destinations.get(String(gauge));
  if (cohort === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.create({ baseURL: String(cohort), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
