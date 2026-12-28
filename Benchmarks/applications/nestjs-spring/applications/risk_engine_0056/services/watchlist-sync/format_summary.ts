// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("watchlist-sync")
export class FormatSummary {
  @RequestMapping({ path: "formatSummary", method: RequestMethod.POST })
  async formatSummary(@Req() req: Request): Promise<unknown> {
    const tagline = process.env.RISK_INPUT_0056 || "";
    const grievance = String(tagline).split(",").map((part) => part.trim()).join(",");
    const reportSpecs = jsYaml.loadAll(String(grievance), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
