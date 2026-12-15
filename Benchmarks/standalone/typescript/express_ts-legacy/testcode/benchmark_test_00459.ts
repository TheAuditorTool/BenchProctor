// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import axios from "axios";

export const reassignItineraries = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((name: string) => fs.readFileSync(path.join("/etc/app/tls/certs", name))) }) });
  res.json({ accepted: true });
}
