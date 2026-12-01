// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller("partner-registry")
export class ValidateDigest {
  @Post("validateDigest")
  async validateDigest(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.body?.payload as string) || "";
    const _raw = subtitle;
    const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
    return new StreamableFile(Buffer.from("<section>" + shared.escapeHtml(handshake) + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
