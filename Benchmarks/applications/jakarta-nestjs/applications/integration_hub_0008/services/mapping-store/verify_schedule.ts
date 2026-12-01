// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("mapping-store")
export class VerifySchedule {
  @Post("verifySchedule")
  async verifySchedule(@Req() req: Request): Promise<unknown> {
    const preface = (req.headers.origin as string) || "";
    const transform = (v: string): string => v.trim();
    const handshake: string = transform(preface);
    JSON.parse(handshake);
    return { created: true };
  }
}
