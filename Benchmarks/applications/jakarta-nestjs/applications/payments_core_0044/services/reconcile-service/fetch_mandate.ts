// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller("reconcile-service")
export class FetchMandate {
  @Post("fetchMandate")
  async fetchMandate(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers["x-forwarded-for"] as string) || "";
    const [ledger] = String(heading).split(',');
    return new StreamableFile(Buffer.from("<section>" + String(ledger).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;") + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
