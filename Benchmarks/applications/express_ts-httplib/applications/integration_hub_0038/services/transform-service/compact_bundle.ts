// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const compactBundle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const passage = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(passage) });
  const handshake = options.value;
  await axios.head(String(handshake), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
