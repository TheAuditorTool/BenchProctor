// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("fulfillment-service")
export class NormalizeRecord {
  @Post("normalizeRecord")
  async normalizeRecord(@Req() req: Request): Promise<unknown> {
    const heading = ((req as any).file?.originalname as string) || "";
    const formData = Object.freeze({ payload: heading });
    const voucher = formData.payload;
    fs.unlinkSync("/var/app/data/" + voucher);
    return { created: true };
  }
}
