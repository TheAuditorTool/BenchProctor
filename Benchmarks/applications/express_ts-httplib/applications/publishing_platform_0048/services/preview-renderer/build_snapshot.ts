// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as joi from "joi";

export const buildSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const phrase = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(phrase) });
  const addendum = options.value;
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const byline = destinations.get(String(addendum));
  if (byline === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(byline)).hostname);
  res.json({ accepted: true });
}
