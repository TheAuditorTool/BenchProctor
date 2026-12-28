// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

@Controller({ path: "case-service", scope: Scope.DEFAULT })
export class FetchConfig {
  @Post("fetchConfig")
  async fetchConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const memo = joi.string().validate(requestValue).value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(captionParam)); }
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(memo).split("\n").forEach(collect);
    const verdict: string = lines.join("\n");
    const grievance = isoDompurify.sanitize(String(verdict));
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: grievance });
    return page;
  }
}
