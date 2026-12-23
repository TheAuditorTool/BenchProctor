// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeSerialize from "node-serialize";

@Controller({ path: "dunning-service", scope: Scope.DEFAULT })
export class BuildCharge {
  @Post("buildCharge")
  async buildCharge(@Req() req: Request): Promise<unknown> {
    const subject = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const arrears = [String(subject), ""].filter((item) => item.length > 0)[0] ?? "";
    nodeSerialize.unserialize(arrears);
    return { created: true };
  }
}
