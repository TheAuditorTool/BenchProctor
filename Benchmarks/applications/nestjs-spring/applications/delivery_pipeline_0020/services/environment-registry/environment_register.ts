// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";

@Controller({ path: "environment-registry", scope: Scope.DEFAULT })
export class RegisterEnvironment {
  @Post("registerEnvironment")
  async registerEnvironment(@Req() req: Request): Promise<unknown> {
    const summary = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const notice = nodeUtil.format("%s", summary);
    await fetch("http://changelog-builder:8080/BuildChangelog", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: notice})});
    return { created: true };
  }
}
