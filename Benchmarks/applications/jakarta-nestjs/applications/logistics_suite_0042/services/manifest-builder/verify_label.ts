// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import axios from "axios";

@Controller()
export class VerifyLabel {
  @Post()
  async verifyLabel(@Req() req: Request): Promise<unknown> {
    const blurb = (req.cookies?.session_token as string) || "";
    const consignment: string = shared.passthrough(blurb);
    const parcel = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(consignment));
    await axios.create({ baseURL: String(parcel), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
