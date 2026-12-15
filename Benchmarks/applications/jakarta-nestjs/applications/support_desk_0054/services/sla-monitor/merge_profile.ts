// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import Ajv from "ajv";

@Controller({ path: "sla-monitor", scope: Scope.DEFAULT })
export class MergeProfile {
  @Post("mergeProfile")
  async mergeProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const footnote = _requestDoc.value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(footnote).split("\n").forEach(collect);
    const inquiry: string = lines.join("\n");
    const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: inquiry });
    return page;
  }
}
