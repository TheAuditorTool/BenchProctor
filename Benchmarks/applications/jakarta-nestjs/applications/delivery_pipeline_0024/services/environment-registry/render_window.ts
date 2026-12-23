// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeSerialize from "node-serialize";

@Controller({ path: "environment-registry", scope: Scope.DEFAULT })
export class RenderWindow {
  @Post("renderWindow")
  async renderWindow(@Req() req: Request): Promise<unknown> {
    const passage = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    let heading;
    try { heading = JSON.parse(passage).value || ""; }
    catch (e) { heading = String(passage); }
    const _record = JSON.parse(heading);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
