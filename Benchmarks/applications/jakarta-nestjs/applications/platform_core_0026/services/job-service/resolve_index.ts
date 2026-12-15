// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, Scope, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

@Controller({ path: "job-service", scope: Scope.DEFAULT })
export class ResolveIndex {
  @Post("resolveIndex")
  async resolveIndex(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const note = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const persona = note != null ? note : '';
    const resolved = path.resolve("/var/app/data", persona);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const handshake = resolved;
    fs.createReadStream(handshake).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
