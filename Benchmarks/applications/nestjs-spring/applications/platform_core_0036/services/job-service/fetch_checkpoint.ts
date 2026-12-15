// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

@Controller("job-service")
export class FetchCheckpoint {
  @Post("fetchCheckpoint")
  async fetchCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const blurb = _boundInput.success ? _boundInput.data : requestValue;
    const [handshake] = String(blurb).split(',');
    const persona = "/var/app/data/" + path.basename(handshake);
    fs.unlinkSync(persona);
    return { created: true };
  }
}
