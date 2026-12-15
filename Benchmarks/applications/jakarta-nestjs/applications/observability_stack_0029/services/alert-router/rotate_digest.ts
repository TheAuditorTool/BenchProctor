// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import { Sequelize } from "sequelize";
import * as joi from "joi";

@Controller({ path: "alert-router", scope: Scope.DEFAULT })
export class RotateDigest {
  @Post("rotateDigest")
  async rotateDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const tagline = joi.string().validate(requestValue).value;
    const gauge = String(tagline).split(/[ \t]+/).join(" ");
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = :id", { replacements: { id: gauge } });
    return { created: true };
  }
}
