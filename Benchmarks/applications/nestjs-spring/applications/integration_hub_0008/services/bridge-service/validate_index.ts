// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";

@Controller("bridge-service")
export class ValidateIndex {
  @Post("validateIndex")
  async validateIndex(@Req() req: Request): Promise<unknown> {
    const preface = (req.body.field as string) || "";
    const handshake = `${preface}`;
    net.connect(80, new URL(String(handshake)).hostname);
    return { created: true };
  }
}
