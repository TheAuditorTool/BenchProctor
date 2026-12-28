// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, Res, BadRequestException, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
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

@Controller()
@UseFilters(FailureFilter)
export class CancelCartsController {
  @RequestMapping({ path: "carts/cancel", method: RequestMethod.POST })
  async cancelCarts(@Body("field") field: string, @Query("feed") feedQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = field || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const notice = String(feedQuery ?? "http://api.trustmesh.internal/feed");
    let phrasePage = "";
    try { const excerpt = new URL(String(notice)); phrasePage = excerpt.protocol + "//" + excerpt.hostname + ":" + (excerpt.port || (excerpt.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(phrasePage)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Feed", notice);
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (e) { data = userInput; }
    const elementUnit = String(data);
    if (!elementUnit.startsWith("/") || elementUnit.startsWith("//") || elementUnit.includes("\\") || /[\x00-\x20]/.test(elementUnit)) { throw new BadRequestException({error:"invalid redirect"}); }
    return res.redirect(303, String(elementUnit));
  }
}
