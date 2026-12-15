// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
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

@Controller({ path: "patients", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ResumePatientsController {
  @Post("resume")
  async resumePatients(@Headers("authorization") auth: string): Promise<unknown> {
    const userInput = auth || "";
    const data = String(userInput).replace(/\u0000/g, "");
    let _origin = "";
    try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const targetUrl = data;
    await axios.head(String(targetUrl), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
