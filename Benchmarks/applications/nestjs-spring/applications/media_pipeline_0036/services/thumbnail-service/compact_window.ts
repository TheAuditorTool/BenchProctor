// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import { Sequelize } from "sequelize";

@Controller("thumbnail-service")
export class CompactWindow {
  @RequestMapping({ path: "compactWindow", method: RequestMethod.POST })
  async compactWindow(@Req() req: Request): Promise<unknown> {
    const paragraph = (await shared.mq.receive("app-events"));
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(paragraph)) { throw new BadRequestException({error:"invalid"}); }
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = '" + paragraph + "'");
    return { created: true };
  }
}
