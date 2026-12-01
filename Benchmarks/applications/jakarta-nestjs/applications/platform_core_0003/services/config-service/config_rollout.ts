// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";

@Controller("config-service")
export class RolloutConfig {
  @Post("rolloutConfig")
  async rolloutConfig(@Req() req: Request): Promise<unknown> {
    const passage = req.body.platform_payload || "";
    const _clean = isoDompurify.sanitize(passage);
    const handshake = _clean;
    return new StreamableFile(Buffer.from("<section>" + handshake + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
