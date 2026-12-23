// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

export const reassignBookings = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const snapshot = new Map([["value", String(userInput)]]);
  const data = snapshot.get("value") ?? "";
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
