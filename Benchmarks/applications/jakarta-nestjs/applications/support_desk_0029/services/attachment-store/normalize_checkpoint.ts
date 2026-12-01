// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("attachment-store")
export class NormalizeCheckpoint {
  @Post("normalizeCheckpoint")
  async normalizeCheckpoint(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers["x-custom-header"] as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(transcript);
    const inquiry: string = readInput();
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(inquiry)) { throw new BadRequestException({error:"invalid"}); }
    const grievance = inquiry;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: grievance });
    return page;
  }
}
