// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import Handlebars from "handlebars";

@Controller({ path: "returns-service", scope: Scope.DEFAULT })
export class ReconcileConfig {
  @Post("reconcileConfig")
  async reconcileConfig(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.headers["x-custom-header"] as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(paragraph).split("\n").forEach(collect);
    const backorder: string = lines.join("\n");
    const voucher = shared.renderMarkdown(backorder);
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: voucher });
    return page;
  }
}
