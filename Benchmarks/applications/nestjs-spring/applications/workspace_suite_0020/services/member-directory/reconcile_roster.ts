// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller("member-directory")
export class ReconcileRoster {
  @Post("reconcileRoster")
  async reconcileRoster(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers["x-forwarded-for"] as string) || "";
    const [excerpt] = String(heading).split(',');
    return new StreamableFile(Buffer.from("<section>" + excerpt + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
