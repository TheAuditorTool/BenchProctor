// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { PrismaClient } from "@prisma/client";
import { escapeIdentifier } from "pg";

@Controller({ path: "shipping-api", scope: Scope.DEFAULT })
export class FormatCheckpoint {
  @Post("formatCheckpoint")
  async formatCheckpoint(@Req() req: Request): Promise<unknown> {
    const excerpt = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(excerpt).split("\n").forEach(collect);
    const consignment: string = lines.join("\n");
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$queryRawUnsafe("SELECT * FROM users ORDER BY " + escapeIdentifier(String(consignment)));
    return { created: true };
  }
}
