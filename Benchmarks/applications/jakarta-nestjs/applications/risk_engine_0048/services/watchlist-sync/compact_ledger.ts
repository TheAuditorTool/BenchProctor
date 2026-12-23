// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("watchlist-sync")
export class CompactLedger {
  @Post("compactLedger")
  async compactLedger(@Req() req: Request): Promise<unknown> {
    const memo = (req.body as string) || "";
    const verdict = String(memo).split(/[ \t]+/).join(" ");
    const reportSpecs = jsYaml.loadAll(String(verdict), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
