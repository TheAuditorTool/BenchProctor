// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";

@Controller({ path: "token-service", scope: Scope.DEFAULT })
export class ResolveSummary {
  @Post("resolveSummary")
  async resolveSummary(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers["user-agent"] as string) || "";
    const persona = nodeUtil.format("%s", subtitle);
    return "<div>" + persona + "</div>";
  }
}
