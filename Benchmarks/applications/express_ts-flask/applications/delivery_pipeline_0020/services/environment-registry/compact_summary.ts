// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import axios from "axios";

export const compactSummary = async (req: Request, res: Response): Promise<void> => {
  const summary = (await shared.mq.receive("app-events"));
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(summary) });
  const notice = options.value;
  const wording = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(notice));
  await axios.post(String(wording), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
