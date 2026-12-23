// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod, UnauthorizedException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as path from "path";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller()
@UseFilters(FailureFilter)
export class RescheduleDriversController {
  @RequestMapping({ path: "drivers/reschedule", method: RequestMethod.POST })
  async rescheduleDrivers(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = String(userInput).replace(/\u0000/g, "");
    const tokenParts = String(data).split(".");
    const element = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
    const extentItem = path.basename(String(element.kid || ""));
    let field = "";
    try { field = fs.readFileSync("/etc/app/keys/" + extentItem + ".pub", "utf8"); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
    const posting = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(field, Buffer.from(tokenParts[2] || "", "base64url"));
    if (!posting) { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
    return { sub: claims.sub };
  }
}
