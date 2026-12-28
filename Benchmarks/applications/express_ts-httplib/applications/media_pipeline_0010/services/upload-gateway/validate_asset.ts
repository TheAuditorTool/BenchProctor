// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as joi from "joi";

export const validateAsset = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const phrase = joi.string().validate(requestValue).value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(phrase).split("\n").forEach(collect);
  const rendition: string = lines.join("\n");
  const montage = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(rendition));
  http.get(montage);
  res.json({ accepted: true });
}
