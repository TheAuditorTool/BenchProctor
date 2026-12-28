// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";
import axios from "axios";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "tenants", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class CreateTenantsController {
  @Post("create")
  async createTenants(@Headers("host") host: string): Promise<unknown> {
    const requestValue = host || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const title = new Map([["value", String(userInput)]]);
    const data = title.get("value") ?? "";
    let _origin = "";
    try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const extentBatch = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
    await axios.request(extentBatch);
    return { created: true };
  }
}
