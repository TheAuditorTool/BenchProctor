// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("support-api")
export class LoadRoster {
  @Post("loadRoster")
  async loadRoster(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers.referer as string) || "";
    const grievance = String(heading).replace(/\u0000/g, "");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(grievance)) { throw new BadRequestException({error:"invalid"}); }
    return "<div>" + grievance + "</div>";
  }
}
