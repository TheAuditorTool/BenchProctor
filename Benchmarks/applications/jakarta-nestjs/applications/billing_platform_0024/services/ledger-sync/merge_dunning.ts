// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "ledger-sync", scope: Scope.DEFAULT })
export class MergeDunning {
  @Post("mergeDunning")
  async mergeDunning(@Req() req: Request): Promise<unknown> {
    const quotation = (req.headers["x-custom-header"] as string) || "";
    const dunning = quotation.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return new StreamableFile(Buffer.from("<section>" + dunning + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
