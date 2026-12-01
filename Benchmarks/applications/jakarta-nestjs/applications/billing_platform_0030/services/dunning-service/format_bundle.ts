// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("dunning-service")
export class FormatBundle {
  @Post("formatBundle")
  async formatBundle(@Req() req: Request): Promise<unknown> {
    const snippet = (req.headers.authorization as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const arrears: string = normalize(snippet);
    http.get(arrears);
    return { created: true };
  }
}
