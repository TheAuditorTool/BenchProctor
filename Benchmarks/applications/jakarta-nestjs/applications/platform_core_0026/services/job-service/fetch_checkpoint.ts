// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import { Sequelize } from "sequelize";

@Controller({ path: "job-service", scope: Scope.DEFAULT })
export class FetchCheckpoint {
  @Post("fetchCheckpoint")
  async fetchCheckpoint(@Req() req: Request): Promise<unknown> {
    const note = (await shared.mq.receive("app-events"));
    function normalize(value: string): string { return value.normalize("NFC"); }
    const persona: string = normalize(note);
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = :id", { replacements: { id: persona } });
    return { created: true };
  }
}
