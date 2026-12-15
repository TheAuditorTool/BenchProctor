// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { Sequelize } from "sequelize";

@Controller()
export class PublishReceipt {
  @RequestMapping({ path: "escalation-service/publishReceipt", method: RequestMethod.POST })
  async publishReceipt(@Req() req: Request): Promise<unknown> {
    const note = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    const _raw = note;
    const grievance = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^(asc|desc|name|created)$/.test(String(grievance))) { throw new BadRequestException({error:"invalid"}); }
    const inquiry = grievance;
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users ORDER BY " + inquiry);
    return { created: true };
  }
}
