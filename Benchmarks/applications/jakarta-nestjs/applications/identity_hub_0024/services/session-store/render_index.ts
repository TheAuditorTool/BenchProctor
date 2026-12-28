// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import { Sequelize } from "sequelize";

@Controller({ path: "session-store", scope: Scope.DEFAULT })
export class RenderIndex {
  @Post("renderIndex")
  async renderIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(passage).split("\n").forEach(collect);
    const persona: string = lines.join("\n");
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = $1", { bind: [persona] });
    return { created: true };
  }
}
