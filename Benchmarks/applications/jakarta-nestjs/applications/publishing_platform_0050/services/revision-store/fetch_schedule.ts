// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "revision-store", scope: Scope.DEFAULT })
export class FetchSchedule {
  @Post("fetchSchedule")
  async fetchSchedule(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.body as string) || "";
    const byline = new TextDecoder("utf-8").decode(Buffer.from(synopsis, "utf-8"));
    const addendum = byline.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return "<div>" + addendum + "</div>";
  }
}
