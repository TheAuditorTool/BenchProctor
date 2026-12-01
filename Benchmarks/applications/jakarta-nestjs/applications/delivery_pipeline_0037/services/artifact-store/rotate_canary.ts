// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller("artifact-store")
export class RotateCanary {
  @Post("rotateCanary")
  async rotateCanary(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.body as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(synopsis);
    const summary: string = readInput();
    const headline = summary.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return new StreamableFile(Buffer.from("<section>" + headline + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
