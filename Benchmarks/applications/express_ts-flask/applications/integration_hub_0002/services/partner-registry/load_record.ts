// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";
import { createClient } from "redis";
import * as jsYamlJsTypes from "js-yaml-js-types";

export const loadRecord = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const phrase = (await _cache.get("user_data")) || "";
  const handshake = Buffer.from(phrase, "base64").toString();
  const reportSpec = jsYaml.load(String(handshake), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
