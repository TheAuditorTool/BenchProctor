// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import { DataTypes, Sequelize } from "sequelize";

@Controller("dunning-service")
export class CollectBatch {
  @RequestMapping({ path: "collectBatch", method: RequestMethod.POST })
  async collectBatch(@Req() req: Request): Promise<unknown> {
    const citation = (await shared.mq.receive("app-events"));
    const dunning = Buffer.from(citation, "base64").toString();
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ where: _sequelize.literal("name = :name"), replacements: { name: dunning } });
    return { created: true };
  }
}
