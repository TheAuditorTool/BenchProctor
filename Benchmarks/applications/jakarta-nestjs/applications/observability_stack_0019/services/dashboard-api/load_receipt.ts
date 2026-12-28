// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller("dashboard-api")
export class LoadReceipt {
  @Post("loadReceipt")
  async loadReceipt(@Req() req: Request): Promise<unknown> {
    const heading = (req.body?.payload as string) || "";
    return new StreamableFile(Buffer.from("<section>" + shared.escapeHtml(heading) + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
