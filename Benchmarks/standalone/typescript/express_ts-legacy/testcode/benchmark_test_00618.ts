// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const cancelRewards = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const segment: string = String(userInput);
  const paragraphStrip: string[] = [];
  let excerpt = 0;
  while (excerpt < segment.length) { paragraphStrip.push(segment.slice(excerpt, excerpt + 4096)); excerpt += 4096; }
  const data: string = paragraphStrip.join('');
  await axios.create({ baseURL: String(data), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
