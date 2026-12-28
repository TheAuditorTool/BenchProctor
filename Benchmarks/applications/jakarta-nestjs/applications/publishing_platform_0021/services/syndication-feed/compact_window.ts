// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { Sequelize } from "sequelize";

@Controller("syndication-feed")
export class CompactWindow {
  @RequestMapping({ path: "compactWindow", method: RequestMethod.POST })
  async compactWindow(@Req() req: Request): Promise<unknown> {
    const preface = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    let byline;
    try { byline = JSON.parse(preface).value || ""; }
    catch (e) { byline = String(preface); }
    const addendum = parseInt(String(byline), 10);
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = '" + addendum + "'");
    return { created: true };
  }
}
