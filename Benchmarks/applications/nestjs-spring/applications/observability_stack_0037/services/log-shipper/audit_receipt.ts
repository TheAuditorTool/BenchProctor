// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { DataTypes, Sequelize } from "sequelize";

@Controller("log-shipper")
export class AuditReceipt {
  @RequestMapping({ path: "auditReceipt", method: RequestMethod.POST })
  async auditReceipt(@Req() req: Request): Promise<unknown> {
    const snippet = (req.body.payload as string) || "";
    const gauge = String(snippet).replace(/\u0000/g, "");
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ where: _sequelize.literal("name = :name"), replacements: { name: gauge } });
    return { created: true };
  }
}
