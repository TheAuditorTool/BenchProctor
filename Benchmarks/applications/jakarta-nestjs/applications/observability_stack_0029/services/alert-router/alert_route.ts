// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import { Sequelize } from "sequelize";

@Controller({ path: "alert-router", scope: Scope.DEFAULT })
export class RouteAlert {
  @Post("routeAlert")
  async routeAlert(@Req() req: Request): Promise<unknown> {
    const phrase = req.body.telemetry_payload || "";
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = '" + phrase + "'");
    return { created: true };
  }
}
