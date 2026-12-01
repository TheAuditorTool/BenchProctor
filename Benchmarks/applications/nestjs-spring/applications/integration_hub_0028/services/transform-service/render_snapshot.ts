// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller("transform-service")
export class RenderSnapshot {
  @Post("renderSnapshot")
  async renderSnapshot(@Req() req: Request): Promise<unknown> {
    const memo = (await shared.mq.receive("app-events"));
    const tokens = String(memo).split(',').filter((t) => t.length > 0);
    const handshake = tokens.join(' ');
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    const orderColumn = '"' + String(handshake).replace(/"/g, '""') + '"';
    await _drizzle.execute(sql.raw("SELECT id, name FROM users ORDER BY " + orderColumn));
    return { created: true };
  }
}
