// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller()
export class PruneRecord {
  @Post()
  async pruneRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const synopsis = joi.string().validate(requestValue).value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const handshake: string = normalize(synopsis);
    fs.unlinkSync("/var/app/data/" + handshake);
    return { created: true };
  }
}
