// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller("reservation-service")
export class CollectRoster {
  @Post("collectRoster")
  async collectRoster(@Req() req: Request): Promise<unknown> {
    const transcript = (req.cookies?.session_token as string) || "";
    const backorder = Buffer.from(transcript, "hex").toString();
    return new StreamableFile(Buffer.from("<section>" + shared.escapeHtml(backorder) + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
