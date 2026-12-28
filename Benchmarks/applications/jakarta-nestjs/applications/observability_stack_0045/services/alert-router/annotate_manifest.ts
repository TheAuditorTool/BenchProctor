// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("alert-router")
export class AnnotateManifest {
  @Post("annotateManifest")
  async annotateManifest(@Req() req: Request): Promise<unknown> {
    const heading = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(heading)) { throw new BadRequestException({error:"invalid"}); }
    return "<div>" + heading + "</div>";
  }
}
