// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller("directory-sync")
export class VerifyDevice {
  @Post("verifyDevice")
  async verifyDevice(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const paragraph = joi.string().validate(requestValue).value;
    const _input = String(paragraph);
    let persona;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': persona = _input.normalize('NFC'); break;
      default: persona = _input; break;
    }
    const blurb = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
    await axios.create({ baseURL: String(blurb), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
