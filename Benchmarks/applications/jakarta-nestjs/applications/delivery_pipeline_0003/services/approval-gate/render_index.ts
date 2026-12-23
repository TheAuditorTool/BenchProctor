// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller()
export class RenderIndex {
  @Post()
  async renderIndex(@Req() req: Request): Promise<unknown> {
    const caption = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(caption) });
    const headline = options.value;
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + headline);
    return { created: true };
  }
}
