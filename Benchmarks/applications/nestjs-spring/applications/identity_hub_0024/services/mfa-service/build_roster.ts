// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller()
export class BuildRoster {
  @Post()
  async buildRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-for"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    const formText = String(passage);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const persona = formData.payload;
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + persona);
    return { created: true };
  }
}
