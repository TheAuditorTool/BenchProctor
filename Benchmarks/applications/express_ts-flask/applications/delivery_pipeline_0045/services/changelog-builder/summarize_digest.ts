// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as http from "http";
import * as joi from "joi";

export const summarizeDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const paragraph = joi.string().validate(requestValue).value;
  const tagline: string = shared.passthrough(paragraph);
  http.get(tagline);
  res.json({ accepted: true });
}
