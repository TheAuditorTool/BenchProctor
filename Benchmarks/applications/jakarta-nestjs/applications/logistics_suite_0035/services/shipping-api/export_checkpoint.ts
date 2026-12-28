// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeSerialize from "node-serialize";

@Controller({ path: "shipping-api", scope: Scope.DEFAULT })
export class ExportCheckpoint {
  @Post("exportCheckpoint")
  async exportCheckpoint(@Req() req: Request): Promise<unknown> {
    const phrase = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const parcel = String(phrase).split(/[ \t]+/).join(" ");
    nodeSerialize.unserialize(parcel);
    return { created: true };
  }
}
