// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import Handlebars from "handlebars";

@Controller("wallet-store")
export class VerifyConfig {
  @Post("verifyConfig")
  async verifyConfig(@Req() req: Request): Promise<unknown> {
    const notice = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(notice).split("\n").forEach(collect);
    const remittance: string = lines.join("\n");
    if (!/^(asc|desc|name|created)$/.test(String(remittance))) { throw new BadRequestException({error:"invalid"}); }
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: remittance });
    return page;
  }
}
