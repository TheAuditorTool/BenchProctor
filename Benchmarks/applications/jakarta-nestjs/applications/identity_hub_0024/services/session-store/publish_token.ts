// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

@Controller({ path: "session-store", scope: Scope.DEFAULT })
export class PublishToken {
  @Post("publishToken")
  async publishToken(@Req() req: Request): Promise<unknown> {
    const passage = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(passage) });
    const persona = options.value;
    const caption = path.resolve("/var/app/data", persona);
    if (!caption.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.writeFileSync(caption, "data");
    return { created: true };
  }
}
