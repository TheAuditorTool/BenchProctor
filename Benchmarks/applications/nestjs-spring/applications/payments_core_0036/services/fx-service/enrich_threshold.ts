// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import isoDompurify from "isomorphic-dompurify";

@Controller("fx-service")
export class EnrichThreshold {
  @Post("enrichThreshold")
  async enrichThreshold(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body.field as string) || "";
    const ledger = nodeUtil.format("%s", tagline);
    const _clean = isoDompurify.sanitize(ledger);
    const disbursement = _clean;
    return new StreamableFile(Buffer.from("<section>" + disbursement + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
