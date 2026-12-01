// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("attachment-store")
export class RotatePolicy {
  @Post("rotatePolicy")
  async rotatePolicy(@Req() req: Request): Promise<unknown> {
    const summary = (req.headers.referer as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(summary);
    const grievance: string = readInput();
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: grievance });
    return page;
  }
}
