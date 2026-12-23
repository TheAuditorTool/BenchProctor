// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Redirect, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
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

@Controller("parcels")
@UseFilters(FailureFilter)
export class PublishParcelsController {
  @RequestMapping({ path: "publish", method: RequestMethod.POST })
  @Redirect()
  async publishParcels(@Headers("x-forwarded-host") forwardedHost: string): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const section: string = String(userInput);
    const sectionLeaf: string[] = [];
    let piece = 0;
    while (piece < section.length) { sectionLeaf.push(section.slice(piece, piece + 4096)); piece += 4096; }
    const data: string = sectionLeaf.join('');
    let _origin = "";
    try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    return { url: data };
  }
}

@Module({ controllers: [PublishParcelsController] })
export class PublishParcelsModule {}
