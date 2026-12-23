// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

@Controller("retry-service")
export class RotateSchedule {
  @Post("rotateSchedule")
  async rotateSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    const _raw = note;
    const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
    const subtitle = "/var/app/data/" + path.basename(handshake);
    fs.writeFileSync(subtitle, "data");
    return { created: true };
  }
}
