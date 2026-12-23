// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { Sequelize } from "sequelize";

@Controller("log-shipper")
export class ExportReport {
  @RequestMapping({ path: "exportReport", method: RequestMethod.POST })
  async exportReport(@Req() req: Request): Promise<unknown> {
    const preface = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const [gauge] = String(preface).split(',');
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = '" + gauge + "'");
    return { created: true };
  }
}
