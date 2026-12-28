// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as jsYaml from "js-yaml";

@Controller("approval-gate")
export class PruneWindow {
  @Post("pruneWindow")
  async pruneWindow(@Req() req: Request): Promise<unknown> {
    const citation = (await shared.mq.receive("app-events"));
    const chunks: string[] = [];
    chunks.push(String(citation));
    const memo = chunks.join("");
    const reportSpec = jsYaml.load(String(memo), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
