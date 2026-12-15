// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller({ path: "ticket-router", scope: Scope.DEFAULT })
export class VerifySummary {
  @Post("verifySummary")
  async verifySummary(@Req() req: Request): Promise<unknown> {
    const footnote = (req.headers.accept as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(footnote).split("\n").forEach(collect);
    const inquiry: string = lines.join("\n");
    const reportSpecs = jsYaml.loadAll(String(inquiry), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
