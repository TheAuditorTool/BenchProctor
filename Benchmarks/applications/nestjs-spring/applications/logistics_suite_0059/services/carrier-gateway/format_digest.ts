// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller("carrier-gateway")
export class FormatDigest {
  @Post("formatDigest")
  async formatDigest(@Req() req: Request): Promise<unknown> {
    const phrase = (req.body as string) || "";
    return new StreamableFile(Buffer.from("<section>" + shared.escapeHtml(phrase) + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
