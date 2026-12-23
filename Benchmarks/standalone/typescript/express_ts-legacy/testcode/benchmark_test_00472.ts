// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as https from "https";
import axios from "axios";

const duplicateProducts = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req as any).files?.[0]?.originalname as string) || "";
  const regionParam = String(req.query.region ?? "eu");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const data = [String(userInput), ""].filter((page) => page.length > 0)[0] ?? "";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  res.json({ accepted: true });
}

export default duplicateProducts;
