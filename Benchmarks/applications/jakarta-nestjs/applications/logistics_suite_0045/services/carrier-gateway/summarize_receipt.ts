// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller("carrier-gateway")
export class SummarizeReceipt {
  @Post("summarizeReceipt")
  async summarizeReceipt(@Req() req: Request): Promise<unknown> {
    const preface = (req.headers["user-agent"] as string) || "";
    const parcel = String(preface).split(/[ \t]+/).join(" ");
    return new StreamableFile(Buffer.from("<section>" + shared.escapeHtml(parcel) + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
