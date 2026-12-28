// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const resolveManifest = async (req: Request, res: Response): Promise<void> => {
  const heading = (await shared.mq.receive("app-events"));
  const payload = { raw: heading, get value() { return String(this.raw).normalize("NFC"); } };
  const cohort = payload.value;
  await fetch(String(cohort), { redirect: "manual" });
  res.json({ accepted: true });
}
