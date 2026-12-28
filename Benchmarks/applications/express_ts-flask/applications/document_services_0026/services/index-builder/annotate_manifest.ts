// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const annotateManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const preface = joi.string().validate(requestValue).value;
  const addendum = String(preface).split(/[ \t]+/).join(" ");
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const dossier = destinations.get(String(addendum));
  if (dossier === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.post(String(dossier), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
