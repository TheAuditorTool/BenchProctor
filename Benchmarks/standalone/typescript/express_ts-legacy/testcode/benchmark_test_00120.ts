// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as https from "https";
import * as joi from "joi";

export const splitParcels = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const regionParam = String(req.query.region ?? "eu");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)));
  const portion = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = portion;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ accepted: true });
}
