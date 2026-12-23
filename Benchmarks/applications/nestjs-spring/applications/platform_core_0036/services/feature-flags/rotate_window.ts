// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "feature-flags", scope: Scope.DEFAULT })
export class RotateWindow {
  @Post("rotateWindow")
  async rotateWindow(@Req() req: Request): Promise<unknown> {
    const blurb = (req.headers["x-forwarded-for"] as string) || "";
    const transform = (v: string): string => v.trim();
    const handshake: string = transform(blurb);
    return new StreamableFile(Buffer.from("<section>" + handshake + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
