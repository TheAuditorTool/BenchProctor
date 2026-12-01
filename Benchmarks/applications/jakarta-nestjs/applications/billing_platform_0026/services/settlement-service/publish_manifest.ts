// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("settlement-service")
export class PublishManifest {
  @Post("publishManifest")
  async publishManifest(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers["user-agent"] as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(subtitle);
    const remittance: string = readInput();
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(remittance)) { throw new BadRequestException({error:"invalid"}); }
    const arrears = remittance;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: arrears });
    return page;
  }
}
