// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("screening-service")
export class FetchRoster {
  @Post("fetchRoster")
  async fetchRoster(@Req() req: Request): Promise<unknown> {
    const notice = (req.body as string) || "";
    const verdict = new TextDecoder("utf-8").decode(Buffer.from(notice, "utf-8"));
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(verdict)) { throw new BadRequestException({error:"invalid"}); }
    const grievance = verdict;
    return "<div>" + grievance + "</div>";
  }
}
