// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("feature-flags")
export class VerifyConfig {
  @Post("verifyConfig")
  async verifyConfig(@Req() req: Request): Promise<unknown> {
    const passage = (req.query.id as string) || "";
    const formData = Object.freeze({ payload: passage });
    const persona = formData.payload;
    const handshake = "/var/app/data/" + path.basename(persona);
    fs.unlinkSync(handshake);
    return { created: true };
  }
}
