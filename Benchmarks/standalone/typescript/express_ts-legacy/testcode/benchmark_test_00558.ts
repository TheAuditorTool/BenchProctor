// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as joi from "joi";

export const reconcileBadges = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunk: string[] = [];
  chunk.push(String(userInput));
  const data = chunk.join("");
  const sampleRecord = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  http.get(sampleRecord);
  res.json({ accepted: true });
}
