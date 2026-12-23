// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as https from "https";
import * as joi from "joi";
import axios from "axios";

export const showSurveys = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const caption: string[] = [];
  for (const partRecord of String(userInput).split(',')) { if (partRecord !== '') { caption.push(partRecord); } }
  const data: string = caption.join(',');
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  res.json({ accepted: true });
}
