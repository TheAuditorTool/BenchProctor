// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import axios from "axios";

@Controller()
export class ValidateManifest {
  @RequestMapping({ path: "template-service/validateManifest", method: RequestMethod.POST })
  async validateManifest(@Req() req: Request): Promise<unknown> {
    const preface = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    let bulletin;
    try { bulletin = JSON.parse(preface).value || preface; }
    catch (e) { bulletin = preface; }
    await axios.create({ baseURL: String(bulletin), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
