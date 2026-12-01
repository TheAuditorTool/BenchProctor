// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("rate-shopper")
export class PublishSummary {
  @Post("publishSummary")
  async publishSummary(@Req() req: Request): Promise<unknown> {
    const preface = (req.body?.payload as string) || "";
    const parcel = await Promise.resolve(preface);
    http.get(parcel);
    return { created: true };
  }
}
