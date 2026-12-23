// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { Sequelize } from "sequelize";

@Controller()
export class NormalizeCheckpoint {
  @RequestMapping({ path: "registry-service/normalizeCheckpoint", method: RequestMethod.POST })
  async normalizeCheckpoint(@Req() req: Request): Promise<unknown> {
    const summary = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const parts: string[] = [];
    for (const token of String(summary).split(',')) { if (token !== '') { parts.push(token); } }
    const handshake: string = parts.join(',');
    const persona = parseInt(String(handshake), 10);
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = '" + persona + "'");
    return { created: true };
  }
}
