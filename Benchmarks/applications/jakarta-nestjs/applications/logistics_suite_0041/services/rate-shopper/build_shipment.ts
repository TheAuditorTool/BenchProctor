// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("rate-shopper")
export class BuildShipment {
  @Post("buildShipment")
  async buildShipment(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers["user-agent"] as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(passage);
    const parcel: string = readInput();
    JSON.parse(parcel);
    return { created: true };
  }
}
