// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "alert-router", scope: Scope.DEFAULT })
export class RotateConfig {
  @Post("rotateConfig")
  async rotateConfig(@Req() req: Request): Promise<unknown> {
    const snippet = (req.headers["x-forwarded-for"] as string) || "";
    const gauge = String(snippet).replace(/\u0000/g, "");
    const cohort = gauge.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return new StreamableFile(Buffer.from("<section>" + cohort + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
