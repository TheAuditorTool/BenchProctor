// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as nodeUtil from "util";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("menus")
@UseFilters(FailureFilter)
export class ReopenMenusController {
  @RequestMapping({ path: "reopen", method: RequestMethod.POST })
  async reopenMenus(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const data = nodeUtil.format("%s", userInput);
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const note = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
    crypto.createCipheriv("des-ede3-ecb", note, null).update(String(data));
    return { created: true };
  }
}

@Module({ controllers: [ReopenMenusController] })
export class ReopenMenusModule {}
