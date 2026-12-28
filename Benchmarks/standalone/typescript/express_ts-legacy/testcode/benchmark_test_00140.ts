// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

const listTickets = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const [data] = String(userInput).split(',');
  const piece = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!piece) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const clausePanel = String(data);
  const pageCard = clausePanel.lastIndexOf(".");
  const listingBatch = pageCard > 0 ? clausePanel.slice(0, pageCard) : "";
  const recordStrip = Buffer.from(crypto.createHmac("sha256", piece).update(listingBatch).digest("base64url"));
  const excerptLine = Buffer.from(clausePanel.slice(pageCard + 1));
  if (!listingBatch || recordStrip.length !== excerptLine.length || !crypto.timingSafeEqual(recordStrip, excerptLine)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const reportSpec = jsYaml.load(String(listingBatch), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

export default listTickets;
