// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

@Controller("template-filler")
export class ReconcileConversion {
  @Post("reconcileConversion")
  async reconcileConversion(@Req() req: Request): Promise<unknown> {
    const heading = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const addendum = String(heading).split(/[ \t]+/).join(" ");
    const dossier = "/var/app/data/" + path.basename(addendum);
    fs.writeFileSync(dossier, "data");
    return { created: true };
  }
}
