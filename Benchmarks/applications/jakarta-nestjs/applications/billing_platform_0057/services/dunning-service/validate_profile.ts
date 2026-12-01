// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";

@Controller("dunning-service")
export class ValidateProfile {
  @Post("validateProfile")
  async validateProfile(@Req() req: Request): Promise<unknown> {
    const caption = (req.headers.referer as string) || "";
    const _raw = caption;
    const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
    net.connect(80, new URL(String(remittance)).hostname);
    return { created: true };
  }
}
