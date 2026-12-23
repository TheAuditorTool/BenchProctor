// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import { DataTypes, Sequelize } from "sequelize";

@Controller()
export class AnnotateDecision {
  @RequestMapping({ path: "rules-service/annotateDecision", method: RequestMethod.POST })
  async annotateDecision(@Req() req: Request): Promise<unknown> {
    const subtitle = (await shared.mq.receive("app-events"));
    const grievance = subtitle != null ? subtitle : '';
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ where: _sequelize.literal("name = '" + grievance + "'") });
    return { created: true };
  }
}
