// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller()
export class AnnotateBatch {
  @Post(":id")
  async annotateBatch(@Req() req: Request): Promise<unknown> {
    const citation = (req.params.id as string) || "";
    const dunning = String(citation).replace(/\u0000/g, "");
    return new StreamableFile(Buffer.from("<section>" + shared.escapeHtml(dunning) + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
