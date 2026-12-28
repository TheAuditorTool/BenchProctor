// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { Sequelize } from "sequelize";

@Controller()
export class InvokeConnector {
  @RequestMapping({ path: "connector-api/invokeConnector", method: RequestMethod.POST })
  async invokeConnector(@Req() req: Request): Promise<unknown> {
    const remark = req.body.integrations_payload || "";
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = :id", { replacements: { id: remark } });
    return { created: true };
  }
}
