// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as joi from "joi";

export const renderCase = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const tagline = joi.string().validate(requestValue).value;
  (globalThis as any).currentInput = tagline;
  const readCurrentInput = (): string => String((globalThis as any).currentInput ?? "");
  const grievance: string = readCurrentInput();
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const verdict = destinations.get(String(grievance));
  if (verdict === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  http.get(verdict);
  res.json({ accepted: true });
}
