// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class MergeStatement {
  @Post(":id")
  async mergeStatement(@Req() req: Request): Promise<unknown> {
    const footnote = (req.params.id as string) || "";
    const remittance = String(footnote).replace(/\u0000/g, "");
    return new StreamableFile(Buffer.from("<section>" + remittance + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
