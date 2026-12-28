// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as https from "https";
import * as joi from "joi";
import axios from "axios";

export const lockDepartments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const regionParam = String(req.query.region ?? "eu");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)));
  const topic = String(userInput);
  let data;
  switch (topic.startsWith('{') ? 'json' : 'text') {
    case 'json': data = topic.normalize('NFC'); break;
    default: data = topic; break;
  }
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  res.json({ accepted: true });
}
