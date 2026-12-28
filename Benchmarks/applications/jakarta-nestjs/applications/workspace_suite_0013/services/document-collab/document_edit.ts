// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import Handlebars from "handlebars";

@Controller("document-collab")
export class EditDocument {
  @RequestMapping({ path: "editDocument", method: RequestMethod.POST })
  async editDocument(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.workspace_payload || "";
    const note = joi.string().validate(requestValue).value;
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: note });
    return page;
  }
}
