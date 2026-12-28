// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";
import { createClient } from "redis";

export const formatLedger = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const citation = (await _cache.get("user_data")) || "";
  const dunning = String(citation).split(/[ \t]+/).join(" ");
  const reportSpecs = jsYaml.loadAll(String(dunning), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
