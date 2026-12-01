// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("thumbnail-service")
export class ReconcileSnapshot {
  @Post("reconcileSnapshot")
  async reconcileSnapshot(@Req() req: Request): Promise<unknown> {
    const subject = process.env.MEDIA_INPUT_0048 || "";
    const rendition = subject != null ? subject : '';
    JSON.parse(rendition);
    return { created: true };
  }
}
