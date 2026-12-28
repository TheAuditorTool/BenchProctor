// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { Sequelize } from "sequelize";

@Controller()
export class ApplyWatermark {
  @RequestMapping({ path: "watermark-service/applyWatermark", method: RequestMethod.POST })
  async applyWatermark(@Req() req: Request): Promise<unknown> {
    const heading = req.body.media_payload || "";
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = '" + heading + "'");
    return { created: true };
  }
}
