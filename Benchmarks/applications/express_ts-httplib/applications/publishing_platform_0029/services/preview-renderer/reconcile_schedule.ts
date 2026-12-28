// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as dgram from "dgram";

export const reconcileSchedule = async (req: Request, res: Response): Promise<void> => {
  const tagline = (await shared.mq.receive("app-events"));
  let byline;
  try { byline = JSON.parse(tagline).value || tagline; }
  catch (e) { byline = tagline; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(byline)).hostname, () => probe.close());
  res.json({ accepted: true });
}
