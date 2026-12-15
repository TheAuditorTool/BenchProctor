// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { Sequelize } from "sequelize";
import * as joi from "joi";

@Controller()
export class FormatWebhook {
  @RequestMapping({ path: "partner-registry/formatWebhook", method: RequestMethod.POST })
  async formatWebhook(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const note = joi.string().validate(requestValue).value;
    const handshake = new TextDecoder("utf-8").decode(Buffer.from(note, "utf-8"));
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = $1", { bind: [handshake] });
    return { created: true };
  }
}
