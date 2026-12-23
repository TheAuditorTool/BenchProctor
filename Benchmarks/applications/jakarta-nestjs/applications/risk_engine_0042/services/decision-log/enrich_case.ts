// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "decision-log", scope: Scope.DEFAULT })
export class EnrichCase {
  @Post("enrichCase")
  async enrichCase(@Req() req: Request): Promise<unknown> {
    const notice = (req.body?.payload as string) || "";
    const [verdict] = String(notice).split(',');
    return new StreamableFile(Buffer.from("<section>" + verdict + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
