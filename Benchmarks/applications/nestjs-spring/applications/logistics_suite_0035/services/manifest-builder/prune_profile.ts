// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import { Sequelize } from "sequelize";
import * as joi from "joi";

@Controller("manifest-builder")
export class PruneProfile {
  @RequestMapping({ path: "pruneProfile", method: RequestMethod.POST })
  async pruneProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    const parcel = nodeUtil.format("%s", phrase);
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = :id", { replacements: { id: parcel } });
    return { created: true };
  }
}
