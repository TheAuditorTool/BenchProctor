// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import { Sequelize } from "sequelize";

@Controller()
export class ResolveSchedule {
  @RequestMapping({ path: "mapping-store/resolveSchedule", method: RequestMethod.POST })
  async resolveSchedule(@Req() req: Request): Promise<unknown> {
    const note = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const [handshake] = String(note).split(',');
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = $id", { bind: { id: handshake } });
    return { created: true };
  }
}
