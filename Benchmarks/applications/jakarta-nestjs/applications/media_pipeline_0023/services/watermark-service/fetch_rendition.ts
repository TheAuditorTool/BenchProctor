// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("watermark-service")
export class FetchRendition {
  @Post("fetchRendition")
  async fetchRendition(@Req() req: Request): Promise<unknown> {
    const quotation = (req.headers["user-agent"] as string) || "";
    const transform = (v: string): string => v.trim();
    const montage: string = transform(quotation);
    fs.writeFileSync("/var/uploads/" + montage, "data");
    return { created: true };
  }
}
