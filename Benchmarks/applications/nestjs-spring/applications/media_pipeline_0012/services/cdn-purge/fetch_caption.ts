// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller("cdn-purge")
export class FetchCaption {
  @RequestMapping({ path: "fetchCaption", method: RequestMethod.POST })
  async fetchCaption(@Req() req: Request): Promise<unknown> {
    const passage = process.env.MEDIA_INPUT_0012 || "";
    const rendition = passage != null ? passage : '';
    const _record = JSON.parse(rendition);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
