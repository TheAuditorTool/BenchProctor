// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller({ path: "signature-verifier", scope: Scope.DEFAULT })
export class CompactCheckpoint {
  @Post("compactCheckpoint")
  async compactCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const heading = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const handshake: string = transform(heading);
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + handshake);
    return { created: true };
  }
}
