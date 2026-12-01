// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";

@Controller("fx-service")
export class BuildReport {
  @Post("buildReport")
  async buildReport(@Req() req: Request): Promise<unknown> {
    const note = (req.cookies?.session_token as string) || "";
    const ledger = Buffer.from(note, "hex").toString();
    const _clean = isoDompurify.sanitize(ledger);
    const disbursement = _clean;
    return new StreamableFile(Buffer.from("<section>" + disbursement + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
