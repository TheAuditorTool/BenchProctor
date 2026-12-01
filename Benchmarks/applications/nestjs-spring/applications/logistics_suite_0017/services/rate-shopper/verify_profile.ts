// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("rate-shopper")
export class VerifyProfile {
  @Post("verifyProfile")
  async verifyProfile(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers["x-forwarded-for"] as string) || "";
    const _input = String(heading);
    let parcel;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': parcel = _input.normalize('NFC'); break;
      default: parcel = _input; break;
    }
    JSON.parse(parcel);
    return { created: true };
  }
}
