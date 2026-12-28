// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller({ path: "approval-gate", scope: Scope.DEFAULT })
export class BuildReport {
  @Post("buildReport")
  async buildReport(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.headers["x-forwarded-host"] as string) || "";
    const parts: string[] = [];
    for (const token of String(synopsis).split(',')) { if (token !== '') { parts.push(token); } }
    const summary: string = parts.join(',');
    const reportSpecs = jsYaml.loadAll(String(summary), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
