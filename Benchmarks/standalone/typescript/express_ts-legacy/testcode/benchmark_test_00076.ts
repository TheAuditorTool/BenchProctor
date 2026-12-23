// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as nodeUtil from "util";
import * as joi from "joi";

export const reconcileMilestones = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sheet = String(req.query.chapter ?? "intro");
  const rowBlock = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(sheet));
  res.set("X-Chapter", rowBlock);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  net.connect(80, new URL(String(data)).hostname);
  res.json({ accepted: true });
}
