// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const summarizeReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const phrase = joi.string().validate(requestValue).value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const parcel: string = normalize(phrase);
  const outbound = { method: "get", url: String(parcel), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
