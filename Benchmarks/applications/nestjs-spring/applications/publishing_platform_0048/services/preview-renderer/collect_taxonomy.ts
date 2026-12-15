// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";
import * as nodeSerialize from "node-serialize";

@Controller({ path: "preview-renderer", scope: Scope.DEFAULT })
export class CollectTaxonomy {
  @Post("collectTaxonomy")
  async collectTaxonomy(@Req() req: Request): Promise<unknown> {
    const phrase = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const addendum = nodeUtil.format("%s", phrase);
    const _record = JSON.parse(addendum);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
