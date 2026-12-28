// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";

export const publishBatch = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers.authorization as string) || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(phrase) });
  const byline = options.value;
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(byline)).hostname, () => probe.close());
  res.json({ accepted: true });
}
