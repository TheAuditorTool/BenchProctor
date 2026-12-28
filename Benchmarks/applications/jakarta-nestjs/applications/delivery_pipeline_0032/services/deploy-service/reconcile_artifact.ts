// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller({ path: "deploy-service", scope: Scope.DEFAULT })
export class ReconcileArtifact {
  @Post("reconcileArtifact")
  async reconcileArtifact(@Req() req: Request): Promise<unknown> {
    const note = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const summary: string = normalize(note);
    if (!/^(asc|desc|name|created)$/.test(String(summary))) { throw new BadRequestException({error:"invalid"}); }
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + summary);
    return { created: true };
  }
}
