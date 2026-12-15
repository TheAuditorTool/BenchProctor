// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as joi from "joi";

export const renderWebhook = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const synopsis = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(synopsis) });
  const handshake = options.value;
  const note = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
  http.get(note);
  res.json({ accepted: true });
}
