// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("activity-feed")
export class FormatMembership {
  @Post("formatMembership")
  async formatMembership(@Req() req: Request): Promise<unknown> {
    const tagline = process.env.WORKSPACE_INPUT_0053 || "";
    const pending: string[] = String(tagline).split(',');
    const collected: string[] = [];
    while (pending.length) { collected.push(pending.shift() ?? ""); }
    const memo: string = collected.join(',');
    const reportSpec = jsYaml.load(String(memo), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
